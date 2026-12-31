import type { Lang } from "@/lib/locales";
import { CASE_PAGES } from "./work";
import { INDUSTRY_PAGES } from "./industries";
import { PRODUCT_PAGES } from "./products";
import { SERVICE_PAGES } from "./services";
import { withOverrides } from "@/lib/content/overrides";
import { customService, orderServices } from "@/lib/content/custom-services";
import { DEFAULT_IMG } from "@/lib/images";
import type { DetailEntry, DetailKind } from "./types";

export type { DetailEntry, DetailKind } from "./types";

/** Each money page with the edits saved in the admin panel (id "<kind>/<slug>"). */
const edited = (list: DetailEntry[]) =>
  list.map((e) => {
    const live = withOverrides(`${e.kind}/${e.slug}`, { en: e.en, ar: e.ar });
    // getters, so the entry follows the database (a spread would freeze today's copy)
    return Object.defineProperties(
      { ...e },
      {
        en: { enumerable: true, get: () => live.en },
        ar: { enumerable: true, get: () => live.ar },
      },
    ) as DetailEntry;
  });

const CODE_SERVICES = edited(SERVICE_PAGES);
let services = CODE_SERVICES;

/** Installs the services added from the admin MCP and the menu order (called by loadSiteContent). */
export function setCustomServices(rows: { slug: string; value: unknown }[], order: unknown) {
  const added = rows.flatMap(({ slug, value }) => {
    const e = customService(slug, value);
    if (!e || CODE_SERVICES.some((c) => c.slug === slug)) return [];
    return [Object.hasOwn(DEFAULT_IMG, e.image) ? e : { ...e, image: "automation" as const }];
  });
  services = orderServices([...CODE_SERVICES, ...added], order);
}

export const DETAIL_PAGES: Record<DetailKind, DetailEntry[]> = {
  get services() {
    return services;
  },
  products: edited(PRODUCT_PAGES),
  industries: edited(INDUSTRY_PAGES),
  work: edited(CASE_PAGES),
};

export const detailPath = (kind: DetailKind, slug: string) => `/${kind}/${slug}`;

export function getDetail(kind: DetailKind, slug: string) {
  return DETAIL_PAGES[kind].find((e) => e.slug === slug);
}

/** Every money-page path, for the sitemap. Read after loadSiteContent(): services can be added live. */
export const detailPaths = () =>
  (Object.keys(DETAIL_PAGES) as DetailKind[]).flatMap((kind) =>
    DETAIL_PAGES[kind].map((e) => detailPath(kind, e.slug)),
  );

/** Light link list (name, summary, href) for menus, hubs and footers — keeps the full copy out of client bundles. */
export type DetailLink = {
  href: string;
  name: string;
  summary: string;
  image: DetailEntry["image"];
};

export function detailLinks(kind: DetailKind, lang: Lang, slugs?: string[]): DetailLink[] {
  const list = slugs
    ? slugs.map((s) => getDetail(kind, s)).filter((e): e is DetailEntry => !!e)
    : DETAIL_PAGES[kind];
  return list.map((e) => ({
    href: detailPath(kind, e.slug),
    name: e[lang].name,
    summary: e[lang].summary,
    image: e.image,
  }));
}

/** Menu groups for the header / footer, both languages. */
export function navMenus(lang: Lang) {
  return {
    services: detailLinks("services", lang),
    products: detailLinks("products", lang),
    industries: detailLinks("industries", lang),
    work: detailLinks("work", lang),
  };
}
export type NavMenus = ReturnType<typeof navMenus>;
