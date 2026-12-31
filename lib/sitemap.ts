import "server-only";

import { bodyImages, getPublishedArticles } from "@/lib/articles";
import { detailLinks, detailPaths, type DetailKind } from "@/lib/content/detail";
import { loadSiteContent } from "@/lib/content/live";
import { pageMeta } from "@/lib/content/overrides";
import type { SitemapUrl } from "@/lib/content/sitemap-xml";
import { IMG } from "@/lib/images";
import { LANGUAGES, localizePathname } from "@/lib/locales";
import { featuredProjects, projects } from "@/lib/projects";
import { absoluteUrl, PUBLIC_PAGE_PATHS, type PublicPage } from "@/lib/seo";
import { getPublishedVideos } from "@/lib/videos";

/**
 * One file per kind of page, English then Arabic. /sitemap.xml lists them. They are served from the
 * root (/sitemap-services.xml, rewrite in next.config.ts): a sitemap covers only its own folder.
 */
export const SITEMAP_GROUPS = [
  "pages",
  "services",
  "products",
  "industries",
  "work",
  "articles",
] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

export const isSitemapGroup = (s: string): s is SitemapGroup =>
  (SITEMAP_GROUPS as readonly string[]).includes(s);

// a page set to noindex or pointed at another canonical in the admin panel leaves the sitemap
const listed = (id: string) => !pageMeta(id).noindex && !pageMeta(id).canonical;

// an unparseable src typed into an article body is skipped, not allowed to fail the whole sitemap
const urlsOf = (images: { src: string }[]) => [
  ...new Set(images.flatMap((i) => (URL.canParse(i.src, "https://x") ? [absoluteUrl(i.src)] : []))),
];

/** The main images of a page; client logos and small previews are left out. */
async function pageImages(id: PublicPage): Promise<string[]> {
  switch (id) {
    case "home":
      return urlsOf([IMG.hero, IMG.agent, IMG.founder, ...featuredProjects().map((p) => p.image)]);
    case "services":
      return urlsOf([IMG.hero]);
    case "products":
      return urlsOf([IMG.products, IMG.construction, IMG.clinic]);
    case "industries":
      return urlsOf([IMG.oman]);
    case "work":
      return urlsOf(projects().map((p) => p.image));
    case "about":
      return urlsOf([IMG.hero, IMG.founder, IMG.oman]);
    case "how-we-work":
      return urlsOf([IMG.approach]);
    case "portfolio": {
      // the covers are an extra: the page itself stays listed when the videos cannot be read
      const videos = await getPublishedVideos().catch(() => []);
      return urlsOf(videos.flatMap((v) => (v.poster ? [{ src: v.poster }] : [])));
    }
    default:
      return [];
  }
}

export async function sitemapUrls(group: SitemapGroup): Promise<SitemapUrl[]> {
  await loadSiteContent();
  const both = (path: string, rest: Omit<SitemapUrl, "loc">) =>
    LANGUAGES.map((lang) => ({ loc: absoluteUrl(localizePathname(path, lang)), ...rest }));

  let urls: SitemapUrl[];
  if (group === "articles") {
    const articles = (await getPublishedArticles()).filter((a) => !a.noindex && !a.canonical);
    urls = articles.flatMap((a) =>
      LANGUAGES.map((lang) => ({
        loc: absoluteUrl(localizePathname(`/articles/${a.slug}`, lang)),
        lastmod: a.date || undefined,
        changefreq: "monthly",
        priority: 0.7,
        images: urlsOf(
          [a.image, ...bodyImages(a[lang].body)].filter(Boolean).map((src) => ({ src })),
        ),
      })),
    );
    if (articles.length)
      urls.unshift(...both("/articles", { changefreq: "monthly", priority: 0.8 }));
  } else if (group === "pages") {
    const pages = (Object.entries(PUBLIC_PAGE_PATHS) as [PublicPage, string][]).filter(
      ([id, path]) => listed(id) && !isSitemapGroup(path.slice(1)),
    );
    urls = (
      await Promise.all(
        pages.map(async ([id, path]) =>
          both(path, {
            changefreq: path === "/" ? "weekly" : "monthly",
            priority: path === "/" ? 1 : 0.8,
            images: await pageImages(id),
          }),
        ),
      )
    ).flat();
  } else {
    // the hub (/services) first, then every page under it
    const image = new Map(
      detailLinks(group satisfies DetailKind, "en").map((d) => [d.href, d.image]),
    );
    const hubPriority = group === "work" ? 0.8 : 0.9;
    urls = [
      ...(listed(group)
        ? both(`/${group}`, {
            changefreq: "monthly",
            priority: hubPriority,
            images: await pageImages(group),
          })
        : []),
      ...detailPaths()
        .filter((p) => p.startsWith(`/${group}/`) && listed(p.slice(1)))
        .flatMap((p) =>
          both(p, {
            changefreq: "monthly",
            priority: hubPriority,
            images: [absoluteUrl(IMG[image.get(p)!].src)],
          }),
        ),
    ];
  }
  // English block first, then Arabic, so the file reads in order
  const ar = (u: SitemapUrl) => Number(/^\/ar(\/|$)/.test(new URL(u.loc).pathname));
  return urls.sort((a, b) => ar(a) - ar(b));
}
