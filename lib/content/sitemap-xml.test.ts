import assert from "node:assert/strict";
import { test } from "node:test";

import { indexXml, urlsetXml } from "./sitemap-xml.ts";

test("urlset: escapes addresses, lists images, leaves out an empty date", () => {
  const xml = urlsetXml([
    {
      loc: "https://x.om/a?b=1&c=2",
      changefreq: "monthly",
      priority: 0.7,
      images: ["https://x.om/i.webp"],
    },
    { loc: "https://x.om/b", lastmod: "2026-12-26", changefreq: "monthly", priority: 0.7 },
  ]);
  assert.match(xml, /<loc>https:\/\/x\.om\/a\?b=1&amp;c=2<\/loc>\n {4}<changefreq>/);
  assert.match(xml, /<image:loc>https:\/\/x\.om\/i\.webp<\/image:loc>/);
  assert.match(xml, /<lastmod>2026-12-26<\/lastmod>/);
  assert.doesNotMatch(xml, /xhtml/);
});

test("index: one entry per file", () => {
  const xml = indexXml([
    { loc: "https://x.om/1.xml" },
    { loc: "https://x.om/2.xml", lastmod: "2026-12-26" },
  ]);
  assert.equal(xml.match(/<sitemap>/g)?.length, 2);
  assert.equal(xml.match(/<lastmod>/g)?.length, 1);
});
