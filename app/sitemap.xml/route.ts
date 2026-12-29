import { indexXml } from "@/lib/content/sitemap-xml";
import { absoluteUrl } from "@/lib/seo";
import { SITEMAP_GROUPS, sitemapUrls } from "@/lib/sitemap";

export const revalidate = 60;

/** The sitemap index: one file per kind of page, empty ones left out. */
export async function GET() {
  const groups = await Promise.all(
    SITEMAP_GROUPS.map(async (g) => ({ g, urls: await sitemapUrls(g) })),
  );
  const files = groups
    .filter(({ urls }) => urls.length)
    .map(({ g, urls }) => ({
      loc: absoluteUrl(`/sitemap-${g}.xml`),
      lastmod: urls
        .flatMap((u) => u.lastmod ?? [])
        .sort()
        .at(-1),
    }));
  return new Response(indexXml(files), { headers: { "Content-Type": "application/xml" } });
}
