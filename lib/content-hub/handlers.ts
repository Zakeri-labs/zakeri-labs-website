import "server-only";

import { z } from "zod";

import { SITE } from "@/lib/site";

import {
  ArticleSchema,
  articleProblem,
  imageExt,
  panelImages,
  sameOrigin,
  serialize,
  sha256,
  toArticleFile,
  type ArticleFile,
  type HubArticle,
} from "./article";
import {
  BranchMoved,
  commitFiles,
  headSha,
  readFolder,
  readText,
  type FileChange,
  type Repo,
} from "./github";

/**
 * The site side of the content-hub contract (§4 article list, §6 webhook).
 *
 * Articles are Keystatic files in the repo, so a delivery is a commit: the article JSON in
 * content/articles and its images in public/images/articles/<slug>/. The commit redeploys the site
 * and the article is live a few minutes later, and it shows in Keystatic and admin.omanai.tech.
 *
 * Safety rules:
 * - content/content-hub.json records, per panel article, its slug and the hash of the file the
 *   connector wrote. A file whose hash no longer matches was edited by a person (Keystatic): the
 *   connector never writes it again (409 edited_on_site).
 * - A slug used by an article the connector did not write is 409 duplicate_slug.
 * - Images are only taken from the panel storage (CONTENT_HUB_MEDIA_ORIGIN).
 * - A repeated delivery of the same content writes nothing (same files → no commit).
 */

export type Reply = { status: number; body: Record<string, unknown> };
export type Config = { repo: Repo; mediaOrigin: string; siteUrl: string };

const INDEX = "content/content-hub.json";
const ARTICLES = "content/articles";
type Index = Record<string, { slug: string; sha: string }>;

const fail = (status: number, code: string, message: string): Reply => ({
  status,
  body: { ok: false, error: { code, message } },
});

export const articleUrl = (cfg: Config, slug: string) => `${cfg.siteUrl}/articles/${slug}`;

const MessageSchema = z.object({
  version: z.literal("1"),
  event: z.string(),
  delivery_id: z.string().uuid(),
  article: z.unknown().optional(),
  engine_article_id: z.string().uuid().optional(),
});

async function readIndex(cfg: Config, ref?: string): Promise<Index> {
  const text = await readText(cfg.repo, INDEX, ref);
  return text ? (JSON.parse(text) as Index) : {};
}

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

class ImageRejected extends Error {}

async function download(url: string, mediaOrigin: string): Promise<Buffer> {
  if (!sameOrigin(url, mediaOrigin)) throw new ImageRejected("not from the panel storage");
  // No redirects: one could lead away from the panel storage.
  const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(10_000) });
  if (res.status >= 400 && res.status < 500) throw new ImageRejected(`HTTP ${res.status}`);
  if (!res.ok) throw new Error(`image download: HTTP ${res.status}`);
  if (Number(res.headers.get("content-length")) > MAX_IMAGE_BYTES) {
    await res.body?.cancel();
    throw new ImageRejected("too large");
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length > MAX_IMAGE_BYTES) throw new ImageRejected("too large");
  return bytes;
}

async function save(
  article: HubArticle,
  status: "draft" | "published",
  cfg: Config,
): Promise<Reply> {
  const problem = articleProblem(article, cfg.mediaOrigin);
  if (problem) return fail(problem.status, problem.code, problem.message);

  // Every read is pinned to one commit, and the commit goes on top of it (see commitFiles).
  const parent = await headSha(cfg.repo);
  const index = await readIndex(cfg, parent);
  const mine = index[article.engine_article_id];
  // The slug is the file name and the URL: a later delivery keeps the first one.
  const slug = mine?.slug ?? article.slug;
  const path = `${ARTICLES}/${slug}.json`;
  const current = await readText(cfg.repo, path, parent);
  let previous: ArticleFile | null = null;
  if (mine) {
    if (current === null)
      return fail(409, "deleted_on_site", "The article was deleted on the site.");
    if (sha256(current) !== mine.sha)
      return fail(409, "edited_on_site", "The article was edited on the site; edit it there.");
    previous = JSON.parse(current) as ArticleFile;
  } else if (current !== null) {
    return fail(409, "duplicate_slug", "Another article already uses this slug.");
  }

  const urls = panelImages(article, cfg.mediaOrigin);
  if (urls.length > 25) return fail(422, "too_many_images", "At most 25 images per article.");
  const files: FileChange[] = [];
  const stored = new Map<string, string>();
  try {
    const downloaded = await Promise.all(urls.map((url) => download(url, cfg.mediaOrigin)));
    let n = 0;
    urls.forEach((url, i) => {
      const bytes = downloaded[i];
      const ext = imageExt(bytes);
      if (!ext) throw new ImageRejected("not a JPEG, PNG or WebP image");
      // Named by content, so a repeat delivery writes the same paths.
      const name =
        url === article.cover?.url
          ? `image-${sha256(bytes).slice(0, 10)}`
          : `img-${++n}-${sha256(bytes).slice(0, 10)}`;
      const file = `public/images/articles/${slug}/${name}.${ext}`;
      files.push({ path: file, content: bytes });
      stored.set(url, file.replace(/^public/, ""));
    });
  } catch (err) {
    if (err instanceof ImageRejected)
      return fail(422, "image_invalid", `An image could not be used: ${err.message}`);
    throw err;
  }

  const today = new Date().toISOString().slice(0, 10);
  // Publishing dates the article today; a draft keeps its date.
  const date =
    status === "published" && previous?.status !== "published" ? today : (previous?.date ?? today);
  const json = serialize(
    toArticleFile({ ...article, slug }, { status, date, stored, related: previous?.related }),
  );
  const reply: Reply = {
    status: 200,
    body: { ok: true, site_article_id: slug, url: articleUrl(cfg, slug), status },
  };
  if (current === json) return reply; // nothing changed: no commit, no redeploy

  files.push({ path, content: json });
  files.push({
    path: INDEX,
    content: `${JSON.stringify({ ...index, [article.engine_article_id]: { slug, sha: sha256(json) } }, null, 2)}\n`,
  });
  await commitFiles(
    cfg.repo,
    parent,
    files,
    `content-hub: ${status === "published" ? "publish" : "draft"} ${slug}`,
  );
  return reply;
}

/** Unpublish: back to draft, only for an article the connector wrote and nobody edited since. */
async function unpublish(id: unknown, cfg: Config): Promise<Reply> {
  const parsed = z.string().uuid().safeParse(id);
  if (!parsed.success)
    return fail(422, "bad_message", "engine_article_id is missing or not a UUID.");
  const engineId = parsed.data;
  const parent = await headSha(cfg.repo);
  const index = await readIndex(cfg, parent);
  const mine = index[engineId];
  if (!mine) return fail(404, "not_found", "No article for this engine_article_id.");
  const path = `${ARTICLES}/${mine.slug}.json`;
  const current = await readText(cfg.repo, path, parent);
  if (current === null) return fail(409, "deleted_on_site", "The article was deleted on the site.");
  if (sha256(current) !== mine.sha)
    return fail(409, "edited_on_site", "The article was edited on the site; change it there.");
  const file = JSON.parse(current) as ArticleFile;
  const reply: Reply = {
    status: 200,
    body: {
      ok: true,
      site_article_id: mine.slug,
      url: articleUrl(cfg, mine.slug),
      status: "draft",
    },
  };
  if (file.status === "draft") return reply;
  const json = serialize({ ...file, status: "draft" });
  await commitFiles(
    cfg.repo,
    parent,
    [
      { path, content: json },
      {
        path: INDEX,
        content: `${JSON.stringify({ ...index, [engineId]: { slug: mine.slug, sha: sha256(json) } }, null, 2)}\n`,
      },
    ],
    `content-hub: unpublish ${mine.slug}`,
  );
  return reply;
}

/**
 * One webhook body whose signature was already checked. When the branch moved while we worked
 * (an editor saved in Keystatic), everything is read again once; a second miss is 503 so the panel retries.
 */
export async function handleWebhook(raw: string, cfg: Config): Promise<Reply> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await dispatch(raw, cfg);
    } catch (err) {
      if (!(err instanceof BranchMoved)) throw err;
    }
  }
  return fail(503, "busy", "The site changed meanwhile; retry later.");
}

async function dispatch(raw: string, cfg: Config): Promise<Reply> {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "bad_json", "The body is not JSON.");
  }
  const msg = MessageSchema.safeParse(json);
  if (!msg.success)
    return fail(
      422,
      "bad_message",
      msg.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
    );
  const { event } = msg.data;
  if (event === "ping") return { status: 200, body: { ok: true } };
  if (event === "article.draft" || event === "article.publish") {
    const article = ArticleSchema.safeParse(msg.data.article);
    if (!article.success)
      return fail(
        422,
        "bad_article",
        article.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
      );
    return save(article.data, event === "article.publish" ? "published" : "draft", cfg);
  }
  if (event === "article.unpublish") {
    const id =
      (msg.data.article as { engine_article_id?: string } | undefined)?.engine_article_id ??
      msg.data.engine_article_id;
    return unpublish(id, cfg);
  }
  return fail(422, "unknown_event", `Unknown event ${event}.`);
}

/** GET article list (§4): every article in the repo, drafts included, so the panel never repeats a subject. */
export async function handleArticleList(url: URL, cfg: Config): Promise<Reply> {
  const page = Math.max(1, Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1);
  const perPage = Math.min(
    200,
    Math.max(1, Number.parseInt(url.searchParams.get("per_page") ?? "200", 10) || 200),
  );
  const since = url.searchParams.get("updated_since");
  if (since && Number.isNaN(Date.parse(since)))
    return fail(400, "bad_updated_since", "updated_since is not an ISO time.");

  const [files, index] = await Promise.all([readFolder(cfg.repo, ARTICLES), readIndex(cfg)]);
  const hubBySlug = new Map(Object.entries(index).map(([id, v]) => [v.slug, id]));
  const items = files
    .filter((f) => f.name.endsWith(".json"))
    .map((f) => {
      const slug = f.name.replace(/\.json$/, "");
      let a: Partial<ArticleFile> = {};
      try {
        a = JSON.parse(f.text) as Partial<ArticleFile>;
      } catch {
        // A broken file is still listed by its slug.
      }
      const date = a.date || "1970-01-01";
      return {
        id: slug,
        url: articleUrl(cfg, slug),
        title: (a.en?.title || slug).slice(0, 500),
        category: null,
        focus_keyword: null,
        tags: null,
        language: "en",
        status: a.status === "published" ? "published" : "draft",
        published_at: a.status === "published" ? `${date}T00:00:00.000Z` : null,
        updated_at: `${date}T00:00:00.000Z`,
        engine_article_id: hubBySlug.get(slug) ?? null,
      };
    })
    // updated_at is the article date (day precision), so compare days: an article dated today stays in.
    .filter(
      (i) => !since || i.updated_at.slice(0, 10) >= new Date(since).toISOString().slice(0, 10),
    )
    .sort((a, b) => a.updated_at.localeCompare(b.updated_at) || a.id.localeCompare(b.id));
  return {
    status: 200,
    body: {
      version: "1",
      page,
      per_page: perPage,
      total: items.length,
      items: items.slice((page - 1) * perPage, page * perPage),
    },
  };
}

export const defaultSiteUrl = () => SITE.url.replace(/\/+$/, "");
