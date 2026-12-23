import { getPublishedArticles } from "@/lib/articles";
import { DETAIL_PAGES, type DetailKind } from "@/lib/content/detail";
import { PATIENT_PACKAGES } from "@/lib/content/detail/lead-generation";
import { loadSiteContent } from "@/lib/content/live";
import { PORTFOLIO } from "@/lib/content/portfolio";
import { SITE_COPY } from "@/lib/content/site-info";
import { SITE } from "@/lib/site";

const fill = (t: string) =>
  t.replace(
    /\{(name|legalName|crNumber|founder|url)\}/g,
    (_, k: "name" | "legalName" | "crNumber" | "founder" | "url") => SITE[k],
  );

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): a plain map of the site for AI assistants and AI search (GEO). */
export async function GET() {
  await loadSiteContent();
  const section = (kind: DetailKind, title: string) =>
    [
      `## ${title}`,
      ...DETAIL_PAGES[kind].map(
        (e) => `- [${e.en.name}](${SITE.url}/${kind}/${e.slug}): ${e.en.summary}`,
      ),
    ].join("\n");

  const articles = await getPublishedArticles();
  const body = [
    `# ${SITE.name}`,
    `> ${fill(SITE_COPY.en.llmsIntro)}`,
    `Office: ${SITE.office.address.en} (map: ${SITE.office.mapUrl}). Hours: ${SITE.office.hours.en}.`,
    `Contact: ${SITE.phone} (WhatsApp), ${SITE.email}, ${SITE.url}/contact. Monthly content packages (social media videos): ${PORTFOLIO.en.packages.items.map((x) => `${x.name} ${x.price} OMR`).join(", ")} a month, details at ${SITE.url}/portfolio#packages. Medical Lead Generation packages for clinics: ${PATIENT_PACKAGES.map((p) => `${p.patients} patient inquiries ${p.omr} OMR`).join(", ")} (Meta ad budget not included), details at ${SITE.url}/services/lead-generation. Other work is priced by scope.`,
    section("services", "Services"),
    section("products", "Products"),
    section("industries", "Industries"),
    section("work", "Case studies"),
    articles.length
      ? [
          "## Articles",
          ...articles.map((a) => `- [${a.en.title}](${SITE.url}/articles/${a.slug})`),
        ].join("\n")
      : "",
    [
      "## Company",
      `- [About IDRAK](${SITE.url}/about)`,
      `- [How we work](${SITE.url}/how-we-work)`,
      `- [Work and portfolio](${SITE.url}/work)`,
      `- [Video portfolio: reels, product films and pitch videos](${SITE.url}/portfolio)`,
    ].join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");

  return new Response(body + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
