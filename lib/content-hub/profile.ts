import "server-only";

import { DETAIL_PAGES, detailPath, type DetailKind } from "@/lib/content/detail";
import { loadSiteContent } from "@/lib/content/live";
import { SITE } from "@/lib/site";

/**
 * GET profile (contract §5): what content-hub needs to write for this site. Articles are written in
 * English with an Arabic translation. Links point to the English pages (the Arabic page of a path is
 * /ar + path). The site has no article categories.
 */
export async function buildProfile() {
  await loadSiteContent();
  const origin = SITE.url.replace(/\/+$/, "");
  const pages = (kind: DetailKind) =>
    DETAIL_PAGES[kind].map((e) => ({
      title: e.en.name,
      url: `${origin}${detailPath(kind, e.slug)}`,
    }));
  return {
    version: "1",
    name: SITE.name,
    domain: new URL(origin).host,
    languages: ["en", "ar"],
    about:
      "IDRAK AI Solutions (Muscat, Oman) builds custom software, AI business automation, WhatsApp AI agents, AI video, content, web design and SEO/GEO for businesses in Oman and the Gulf.",
    audience:
      "Owners and managers of small and mid-size businesses in Oman and the GCC (real estate, healthcare, construction, distribution, facility management, logistics) who want more sales and less manual work from AI.",
    brand: {
      name: SITE.name,
      tone: "Clear, practical and business-focused; no hype, no invented numbers.",
    },
    categories: [],
    services: pages("services"),
    products: pages("products"),
    key_pages: [
      ...pages("industries"),
      ...[
        "/services",
        "/products",
        "/industries",
        "/work",
        "/portfolio",
        "/about",
        "/how-we-work",
        "/contact",
        "/articles",
      ].map((p) => ({
        title: p.slice(1).replace(/-/g, " "),
        url: `${origin}${p}`,
      })),
    ],
    facts: [],
    suggested_rules: {
      do: [
        "Internal links only to the site's own paths, e.g. /services/whatsapp-ai-automation",
        "Oman and GCC examples",
      ],
      dont: ["Prices, client names, results or certifications the site does not state"],
    },
    updated_at: new Date().toISOString(),
  };
}
