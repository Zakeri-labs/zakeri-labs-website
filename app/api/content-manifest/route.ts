import { ABOUT } from "@/lib/content/about";
import { COMMON } from "@/lib/content/common";
import { CONTACT } from "@/lib/content/contact";
import { DELETION } from "@/lib/content/deletion";
import { DETAIL_PAGES, detailPath } from "@/lib/content/detail";
import { HOME } from "@/lib/content/home";
import { HOW } from "@/lib/content/how";
import { defaultCopy } from "@/lib/content/live";
import { DEFAULT_COPY } from "@/lib/content/overrides";
import { PORTFOLIO } from "@/lib/content/portfolio";
import { PRICES } from "@/lib/content/prices";
import { PRIVACY } from "@/lib/content/privacy";
import { PRODUCTS } from "@/lib/content/products";
import { SERVICES } from "@/lib/content/services";
import { TERMS } from "@/lib/content/terms";
import { WORK } from "@/lib/content/work";
import { DEFAULT_CLIENTS } from "@/lib/clients";
import { DEFAULT_IMG } from "@/lib/images";
import { DEFAULT_PROJECTS, INDUSTRIES } from "@/lib/projects";
import { PUBLIC_PAGE_PATHS, type PublicPage } from "@/lib/seo";

export const dynamic = "force-static";

// importing a module registers its default copy; listing them here keeps the bundler from dropping any
void [
  ABOUT,
  COMMON,
  CONTACT,
  DELETION,
  HOME,
  HOW,
  PORTFOLIO,
  PRICES,
  PRIVACY,
  PRODUCTS,
  SERVICES,
  TERMS,
  WORK,
];

/** Copy that belongs to no single page. */
const SHARED = ["common", "site", "articles", "projects", "errors"];

const NAMES: Record<string, string> = {
  home: "Home",
  services: "Services (hub)",
  products: "Products (hub)",
  industries: "Industries (hub)",
  work: "Work (hub)",
  portfolio: "Video portfolio",
  prices: "Price list (sellers share it)",
  about: "About",
  "how-we-work": "How we work",
  contact: "Contact",
  privacy: "Privacy",
  terms: "Terms",
  deletion: "Data deletion",
  common: "Shared: menu, footer, forms",
  site: "Company facts: name, phone, email, addresses, hours",
  articles: "Articles page labels",
  projects: "Website portfolio: sector names and card labels",
  errors: "404 and error pages",
};

/**
 * What the admin panel needs to edit pages: every page, its URL and every string as written in the code
 * (the defaults, before any panel edit). Public copy only; nothing here is secret.
 */
export function GET() {
  const hubs = [...(Object.keys(PUBLIC_PAGE_PATHS) as PublicPage[]), ...SHARED].map((id) => {
    const page = id in PUBLIC_PAGE_PATHS ? (id as PublicPage) : null;
    return {
      id,
      kind: page ? "hub" : "shared",
      name: NAMES[id] ?? id,
      path: page ? PUBLIC_PAGE_PATHS[page] : null,
      image: null,
      copy: defaultCopy(id),
    };
  });
  const details = (Object.keys(DETAIL_PAGES) as (keyof typeof DETAIL_PAGES)[]).flatMap((kind) =>
    // services added from the MCP are edited there, not as page strings
    DETAIL_PAGES[kind]
      .filter((e) => !e.custom)
      .map((e) => {
        const id = `${kind}/${e.slug}`;
        return {
          id,
          kind,
          name: (DEFAULT_COPY[id]?.en as { name?: string })?.name ?? e.slug,
          path: detailPath(kind, e.slug),
          image: DEFAULT_IMG[e.image]?.src ?? null,
          copy: defaultCopy(id),
        };
      }),
  );
  // the key visuals as built into the code, so the panel can show each one and offer to replace it
  const images = Object.entries(DEFAULT_IMG).map(([key, v]) => ({
    key,
    src: v.src,
    width: v.width,
    height: v.height,
  }));
  return Response.json({
    generated: new Date().toISOString(),
    pages: [...hubs, ...details],
    images,
    // the project and client lists as written in the code (the seed); the panel edits the stored ones
    lists: { _projects: DEFAULT_PROJECTS, _clients: DEFAULT_CLIENTS },
    industries: INDUSTRIES,
  });
}
