import { urlsetXml } from "@/lib/content/sitemap-xml";
import { isSitemapGroup, SITEMAP_GROUPS, sitemapUrls } from "@/lib/sitemap";

export const revalidate = 60;
export const dynamicParams = false;

export const generateStaticParams = () => SITEMAP_GROUPS.map((g) => ({ file: `${g}.xml` }));

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const group = (await params).file.replace(/\.xml$/, "");
  if (!isSitemapGroup(group)) return new Response("Not found", { status: 404 });
  return new Response(urlsetXml(await sitemapUrls(group)), {
    headers: { "Content-Type": "application/xml" },
  });
}
