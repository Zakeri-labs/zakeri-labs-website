import { Fragment, type ComponentType } from "react";
import { notFound } from "next/navigation";

import { COMMON } from "@/lib/content/common";
import { loadSiteContent } from "@/lib/content/live";
import { pageMeta } from "@/lib/content/overrides";
import { navMenus, type NavMenus } from "@/lib/content/detail";
import { isLocalizedLang, type Lang } from "@/lib/locales";
import {
  createPageMetadata,
  FAQS,
  getBreadcrumbJsonLd,
  getAboutJsonLd,
  getFaqJsonLd,
  getIndustriesJsonLd,
  getProductsJsonLd,
  getProjectsJsonLd,
  getServicesJsonLd,
  jsonLdScript,
  PUBLIC_PAGE_PATHS,
  type PublicPage,
} from "@/lib/seo";

/** Page components may ignore `lang` (client pages read it from context). */
export type PageComponent = ComponentType<{ lang: Lang; menus: NavMenus }>;

/**
 * Structured data per page. Components are passed in by each route file (not
 * imported here) so a route only bundles its own page.
 */
const JSON_LD: Partial<Record<PublicPage, (lang: Lang) => object[]>> = {
  services: (l) => [getServicesJsonLd(l), getFaqJsonLd(FAQS.services(l))],
  products: (l) => [getProductsJsonLd(l), getFaqJsonLd(FAQS.products(l))],
  industries: (l) => [getIndustriesJsonLd(l)],
  work: (l) => [getProjectsJsonLd(l)],
  about: (l) => [getAboutJsonLd(l)],
  "how-we-work": (l) => [getFaqJsonLd(FAQS["how-we-work"](l))],
  contact: (l) => [getFaqJsonLd(FAQS.contact(l))],
};

/** Short page name for breadcrumbs: the part of the SEO title before " | ". */
const SEO_TITLE = (page: PublicPage, lang: Lang) =>
  (createPageMetadata(page, lang).title as { absolute: string }).absolute.split(" | ")[0];

/** Default copy from lib/seo.tsx, with the title, description and settings saved in the admin panel. */
async function pageMetadata(page: PublicPage, lang: Lang) {
  await loadSiteContent();
  const m = pageMeta(page);
  return createPageMetadata(page, lang, {
    title: m.title(lang),
    description: m.description(lang),
    ogTitle: m.ogTitle(lang),
    ogDescription: m.ogDescription(lang),
    noindex: m.noindex,
    canonical: m.canonical,
    ogImage: m.ogImage,
  });
}

function render(page: PublicPage, Component: PageComponent, lang: Lang) {
  const crumbs =
    page === "home"
      ? null
      : getBreadcrumbJsonLd(
          [
            { name: COMMON[lang].nav["/"], path: "/" },
            { name: SEO_TITLE(page, lang), path: PUBLIC_PAGE_PATHS[page] },
          ],
          lang,
        );
  return (
    <>
      {crumbs && jsonLdScript(crumbs)}
      {JSON_LD[page]?.(lang).map((data, i) => (
        <Fragment key={i}>{jsonLdScript(data)}</Fragment>
      ))}
      <Component lang={lang} menus={navMenus(lang)} />
    </>
  );
}

/** English route at the root: `/services`. */
export function enPage(page: PublicPage, Component: PageComponent) {
  return {
    generateMetadata: () => pageMetadata(page, "en"),
    Page: async () => {
      await loadSiteContent();
      return render(page, Component, "en");
    },
  };
}

type Params = { params: Promise<{ lang: string }> };

/** Localized route under `/[lang]`: `/ar/services`. */
export function localizedPage(page: PublicPage, Component: PageComponent) {
  return {
    generateMetadata: async ({ params }: Params) => {
      const { lang } = await params;
      if (!isLocalizedLang(lang)) notFound();
      return pageMetadata(page, lang);
    },
    Page: async ({ params }: Params) => {
      const { lang } = await params;
      if (!isLocalizedLang(lang)) notFound();
      await loadSiteContent();
      return render(page, Component, lang);
    },
  };
}
