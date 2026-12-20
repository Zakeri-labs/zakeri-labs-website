import "server-only";

import Markdoc, { Tag, type Config, type Node } from "@markdoc/markdoc";
import { cache } from "react";

import type { Lang } from "@/lib/locales";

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

/** Markdoc body → renderable tree (headings, lists, links, bold, images, tables). */
/** Body images load lazily and decode off the main thread (articles can hold many). */
const BODY: Config = {
  nodes: {
    // The page title is the only H1: body headings shift down one level ("#" becomes H2, "##" H3).
    heading: {
      render: "h2",
      children: ["inline"],
      attributes: { id: { type: String }, level: { type: Number, required: true } },
      transform: (node, config) =>
        new Tag(
          `h${Math.max(2, Math.min(6, (Number(node.attributes.level) || 1) + 1))}`,
          node.transformAttributes(config).id ? { id: node.transformAttributes(config).id } : {},
          node.transformChildren(config),
        ),
    },
    // A table scrolls sideways inside its own box on a narrow screen instead of widening the page.
    table: {
      render: "table",
      children: ["thead", "tbody", "tr", "th", "td"],
      transform: (node, config) =>
        new Tag("div", { class: "article-table" }, [
          new Tag("table", {}, node.transformChildren(config)),
        ]),
    },
    image: {
      attributes: { src: { type: String }, alt: { type: String }, title: { type: String } },
      transform: (node, config) =>
        new Tag("img", { ...node.transformAttributes(config), loading: "lazy", decoding: "async" }),
    },
  },
};

export function renderBody(body: Node) {
  return Markdoc.transform(body, BODY);
}
