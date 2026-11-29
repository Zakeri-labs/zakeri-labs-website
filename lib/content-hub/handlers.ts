import "server-only";

import { revalidateTag } from "next/cache";
import { z } from "zod";

import { ARTICLES_TAG } from "@/lib/articles";
import { SITE } from "@/lib/site";

import {
  ArticleSchema,
  articleProblem,
  contentHash,
  imageExt,
  panelImages,
  sameOrigin,
  sha256,
  toArticleFile,
  type ArticleFile,
  type HubArticle,
} from "./article";
import {
  RowChanged,
  findByHub,
  findBySlug,
  insertRow,
  listAll,
  pruneImages,
  publicImageUrl,
  updateRow,
  uploadImage,
  type Db,
} from "./store";

/**
 * The site side of the content-hub contract (§4 article list, §6 webhook).
 *
 * Articles are rows of site_articles in the CRM Supabase (images in the bucket site-articles), the
 * same table admin.omanai.tech/admin/articles edits. A delivery writes one row and the article pages
 * revalidate at once (tag "articles"); no commit, no redeploy.
 *
 * Safety rules:
 * - hub_id is the panel's article id, hub_hash the hash of the content the connector last wrote. A row
 *   whose content no longer hashes to hub_hash was edited by a person: never written again (409
 *   edited_on_site). Writes are compare-and-set on hub_hash, so a concurrent edit is never overwritten.
 * - A slug held by an article the connector did not write is 409 duplicate_slug.
 * - Images are only taken from the panel storage (CONTENT_HUB_MEDIA_ORIGIN).
 * - A repeated delivery of the same content writes nothing.
 */

export type Reply = { status: number; body: Record<string, unknown> };
export type Config = { db: Db; mediaOrigin: string; siteUrl: string };

const ROW = "slug,status,date,image,canonical,noindex,related,en,ar,hub_id,hub_hash";
type Row = ArticleFile & { slug: string; hub_id: string | null; hub_hash: string | null };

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

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MIME = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;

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

const ok = (cfg: Config, slug: string, status: string): Reply => ({
  status: 200,
  body: { ok: true, site_article_id: slug, url: articleUrl(cfg, slug), status },
});

async function save(
  article: HubArticle,
  status: "draft" | "published",
  cfg: Config,
): Promise<Reply> {
  const problem = articleProblem(article, cfg.mediaOrigin);
  if (problem) return fail(problem.status, problem.code, problem.message);

  const mine = await findByHub<Row>(cfg.db, article.engine_article_id, ROW);
  // The slug is the URL: a later delivery keeps the first one.
  const slug = mine?.slug ?? article.slug;
  if (mine && contentHash(mine) !== mine.hub_hash)
    return fail(409, "edited_on_site", "The article was edited on the site; edit it there.");
  if (!mine && (await findBySlug<Row>(cfg.db, slug, "slug")))
    return fail(409, "duplicate_slug", "Another article already uses this slug.");

  const urls = panelImages(article, cfg.mediaOrigin);
  if (urls.length > 25) return fail(422, "too_many_images", "At most 25 images per article.");
  const uploads: { path: string; bytes: Buffer; type: string }[] = [];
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
      const path = `${slug}/${name}.${ext}`;
      uploads.push({ path, bytes, type: MIME[ext] });
      stored.set(url, publicImageUrl(cfg.db, path));
    });
  } catch (err) {
    if (err instanceof ImageRejected)
      return fail(422, "image_invalid", `An image could not be used: ${err.message}`);
    throw err;
  }

  const today = new Date().toISOString().slice(0, 10);
  // Publishing dates the article today; a draft keeps its date.
  const date =
    status === "published" && mine?.status !== "published" ? today : (mine?.date ?? today);
  const content = toArticleFile(
    { ...article, slug },
    { status, date, stored, related: mine?.related },
  );
  const hash = contentHash(content);
  if (mine && hash === mine.hub_hash) return ok(cfg, slug, status); // nothing changed

  await Promise.all(uploads.map((u) => uploadImage(cfg.db, u.path, u.bytes, u.type)));
  const row = { ...content, hub_hash: hash, updated_by: "content-hub" };
  if (mine) await updateRow(cfg.db, slug, mine.hub_hash!, row);
  else await insertRow(cfg.db, { slug, hub_id: article.engine_article_id, ...row });
  revalidateTag(ARTICLES_TAG);
  // best effort: a failed cleanup only leaves an unused file behind
  await pruneImages(cfg.db, slug, stored.values()).catch(() => {});
  return ok(cfg, slug, status);
}

/** Unpublish: back to draft, only for an article the connector wrote and nobody edited since. */
async function unpublish(id: unknown, cfg: Config): Promise<Reply> {
  const parsed = z.string().uuid().safeParse(id);
  if (!parsed.success)
    return fail(422, "bad_message", "engine_article_id is missing or not a UUID.");
  const mine = await findByHub<Row>(cfg.db, parsed.data, ROW);
  if (!mine) return fail(404, "not_found", "No article for this engine_article_id.");
  if (contentHash(mine) !== mine.hub_hash)
    return fail(409, "edited_on_site", "The article was edited on the site; change it there.");
  if (mine.status === "draft") return ok(cfg, mine.slug, "draft");
  const content = { ...mine, status: "draft" as const };
  await updateRow(cfg.db, mine.slug, mine.hub_hash!, {
    status: "draft",
    hub_hash: contentHash(content),
    updated_by: "content-hub",
  });
  revalidateTag(ARTICLES_TAG);
  return ok(cfg, mine.slug, "draft");
}

/**
 * One webhook body whose signature was already checked. When the row changed while we worked (an
 * editor saved, or a parallel delivery), everything is read again once; a second miss is 503.
 */
export async function handleWebhook(raw: string, cfg: Config): Promise<Reply> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await dispatch(raw, cfg);
    } catch (err) {
      if (!(err instanceof RowChanged)) throw err;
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

/** GET article list (§4): every article in site_articles, drafts included, so the panel never repeats a subject. */
export async function handleArticleList(url: URL, cfg: Config): Promise<Reply> {
  const page = Math.max(1, Number.parseInt(url.searchParams.get("page") ?? "1", 10) || 1);
  const perPage = Math.min(
    200,
    Math.max(1, Number.parseInt(url.searchParams.get("per_page") ?? "200", 10) || 200),
  );
  const since = url.searchParams.get("updated_since");
  if (since && Number.isNaN(Date.parse(since)))
    return fail(400, "bad_updated_since", "updated_since is not an ISO time.");

  const rows = await listAll<{
    slug: string;
    status: string;
    date: string;
    title: string | null;
    hub_id: string | null;
    updated_at: string;
  }>(cfg.db, "slug,status,date,title:en->>title,hub_id,updated_at");
  const items = rows
    .filter((r) => !since || Date.parse(r.updated_at) >= Date.parse(since))
    .map((r) => ({
      id: r.slug,
      url: articleUrl(cfg, r.slug),
      title: (r.title || r.slug).slice(0, 500),
      category: null,
      focus_keyword: null,
      tags: null,
      language: "en",
      status: r.status === "published" ? "published" : "draft",
      published_at: r.status === "published" ? `${r.date}T00:00:00.000Z` : null,
      updated_at: new Date(r.updated_at).toISOString(),
      engine_article_id: r.hub_id,
    }));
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
