import "server-only";

import Markdoc, { Tag, type Config, type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import { cache } from "react";

import { sitePath } from "@/lib/article-links";
import { localizePathname, type Lang } from "@/lib/locales";

/**
 * Articles live in the CRM Supabase, table site_articles (schema: supabase/migrations), written by
 * admin.omanai.tech/admin/articles and by the content-hub webhook. Service role only, like site_videos.
 * `draft` articles are reachable by URL for review but are noindex and left out of the list and the
 * sitemap. Pages revalidate every minute and right away after a webhook delivery (tag "articles").
 */
export type ArticleCopy = {
  title: string;
  description: string;
  seoTitle: string;
  imageAlt: string;
  body: Node;
};

export type Article = {
  slug: string;
  status: "draft" | "published";
  date: string;
  image: string;
  canonical: string | null;
  noindex: boolean;
  related: { href: string; label: Record<Lang, string> }[];
} & Record<Lang, ArticleCopy>;

type Copy = {
  title: string;
  description?: string;
  seoTitle?: string;
  imageAlt?: string;
  body: string;
};
export type ArticleRow = {
  slug: string;
  status: "draft" | "published";
  date: string;
  image: string;
  canonical: string | null;
  noindex: boolean;
  related: { href: string; en: string; ar: string }[];
  en: Copy;
  ar: Copy;
};

export const ARTICLES_TAG = "articles";
const COLUMNS = "slug,status,date,image,canonical,noindex,related,en,ar";

async function readRows(): Promise<ArticleRow[]> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return []; // local dev without the CRM: no articles
  const res = await fetch(
    `${url}/rest/v1/site_articles?select=${COLUMNS}&order=date.desc,slug.asc`,
    {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 60, tags: [ARTICLES_TAG] },
      signal: AbortSignal.timeout(8000),
    },
  );
  // Throwing keeps the last good ISR page instead of caching "no articles" during a Supabase blip.
  if (!res.ok) throw new Error(`site_articles: HTTP ${res.status}`);
  return (await res.json()) as ArticleRow[];
}

export const getArticles = cache(
  async (): Promise<Article[]> =>
    (await readRows()).map((e) => {
      const copy = (l: Lang): ArticleCopy => ({
        title: e[l].title,
        description: e[l].description ?? "",
        seoTitle: e[l].seoTitle ?? "",
        imageAlt: e[l].imageAlt ?? "",
        body: Markdoc.parse(e[l].body ?? ""),
      });
      return {
        slug: e.slug,
        status: e.status === "published" ? "published" : "draft",
        date: e.date ?? "",
        image: e.image ?? "",
        canonical: e.canonical || null,
        noindex: e.noindex,
        related: (e.related ?? []).map((r) => ({ href: r.href, label: { en: r.en, ar: r.ar } })),
        en: copy("en"),
        ar: copy("ar"),
      };
    }),
);

export const getPublishedArticles = async () =>
  (await getArticles()).filter((a) => a.status === "published");

export const findArticle = async (slug: string) =>
  (await getArticles()).find((a) => a.slug === slug);

/** Every link target in a body, for finding related articles. */
export function bodyLinks(body: Node): string[] {
  const out: string[] = [];
  for (const n of body.walk())
    if (n.type === "link" && typeof n.attributes.href === "string") out.push(n.attributes.href);
  return out;
}

/** Every image in a body, for the sitemap. */
export function bodyImages(body: Node): string[] {
  const out: string[] = [];
  for (const n of body.walk())
    if (n.type === "image" && typeof n.attributes.src === "string") out.push(n.attributes.src);
  return out;
}

const isTag = (n: RenderableTreeNode, name?: string): n is Tag =>
  Tag.isTag(n) && (!name || n.name === name);

/**
 * Markdoc body → renderable tree. `ArticleImage` and `ReadNext` are React components the page passes in.
 * `shift` moves the headings so the top one in the body is H2 (the page title is the only H1): the admin
 * writes "#" or "##" as the first level, the panel always "##".
 */
const bodyConfig = (lang: Lang, shift: number): Config => ({
  nodes: {
    heading: {
      children: ["inline"],
      attributes: { id: { type: String }, level: { type: Number, required: true } },
      transform: (node, config) => {
        const { id } = node.transformAttributes(config);
        const level = Math.max(2, Math.min(6, (Number(node.attributes.level) || 1) + shift));
        return new Tag(`h${level}`, id ? { id } : {}, node.transformChildren(config));
      },
    },
    // An image on its own line is a block, not a paragraph.
    paragraph: {
      transform: (node, config) => {
        const children = node.transformChildren(config);
        return children.length === 1 && isTag(children[0], "ArticleImage")
          ? children[0]
          : new Tag("p", {}, children);
      },
    },
    // Links to this site stay in the reader's language and in the tab; the others open a new one.
    link: {
      attributes: { href: { type: String, required: true }, title: { type: String } },
      transform: (node, config) => {
        const { href = "", title } = node.transformAttributes(config);
        const path = sitePath(String(href));
        return new Tag(
          "a",
          {
            ...(title ? { title } : {}),
            ...(path
              ? { href: localizePathname(path, lang) }
              : /^https?:/i.test(String(href))
                ? { href, target: "_blank", rel: "noopener", "data-external": "" }
                : { href }),
          },
          node.transformChildren(config),
        );
      },
    },
    // A table scrolls sideways inside its own box on a narrow screen instead of widening the page.
    table: {
      children: ["thead", "tbody", "tr", "th", "td"],
      transform: (node, config) =>
        new Tag("div", { class: "article-table" }, [
          new Tag("table", {}, node.transformChildren(config)),
        ]),
    },
    image: {
      attributes: { src: { type: String }, alt: { type: String }, title: { type: String } },
      transform: (node, config) => new Tag("ArticleImage", node.transformAttributes(config)),
    },
  },
});

/** `readNext`: put the ReadNext card before the section in the middle of an article with 4+ sections. */
export function renderBody(body: Node, lang: Lang, readNext = false): RenderableTreeNode {
  const levels = [...body.walk()]
    .filter((n) => n.type === "heading")
    .map((n) => Number(n.attributes.level) || 1);
  const tree = Markdoc.transform(body, bodyConfig(lang, 2 - Math.min(2, ...levels)));
  if (readNext && isTag(tree)) {
    const at = tree.children.flatMap((c, i) => (isTag(c, "h2") ? [i] : []));
    if (at.length >= 4) tree.children.splice(at[Math.floor(at.length / 2)], 0, new Tag("ReadNext"));
  }
  return tree;
}
