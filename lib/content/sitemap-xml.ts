/** One address in a sitemap file. */
export type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: number;
  images?: string[];
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';

/**
 * No xhtml:link here on purpose: with that namespace a browser shows the file as one block of text.
 * Google needs hreflang in one place only, and every page has it in its <head> (lib/seo.tsx).
 */
export function urlsetXml(urls: SitemapUrl[]): string {
  const body = urls.map((u) =>
    [
      "  <url>",
      `    <loc>${esc(u.loc)}</loc>`,
      ...(u.lastmod ? [`    <lastmod>${esc(u.lastmod)}</lastmod>`] : []),
      `    <changefreq>${u.changefreq}</changefreq>`,
      `    <priority>${u.priority}</priority>`,
      ...(u.images ?? []).map(
        (src) => `    <image:image>\n      <image:loc>${esc(src)}</image:loc>\n    </image:image>`,
      ),
      "  </url>",
    ].join("\n"),
  );
  return `${HEAD}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body.join("\n")}\n</urlset>\n`;
}

export function indexXml(files: { loc: string; lastmod?: string }[]): string {
  const body = files.map(
    (f) =>
      `  <sitemap>\n    <loc>${esc(f.loc)}</loc>\n${f.lastmod ? `    <lastmod>${esc(f.lastmod)}</lastmod>\n` : ""}  </sitemap>`,
  );
  return `${HEAD}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body.join("\n")}\n</sitemapindex>\n`;
}
