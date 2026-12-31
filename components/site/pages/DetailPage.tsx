import Markdoc from "@markdoc/markdoc";
import { ArrowRight } from "lucide-react";
import React from "react";

import {
  CheckList,
  Chips,
  Container,
  Cta,
  Faq,
  FinalCta,
  PageHero,
  Reveal,
  Section,
  SectionHeading,
  Steps,
  Visual,
} from "@/components/site/blocks";
import { LeadPackages } from "@/components/site/LeadPackages";
import { LocalizedLink } from "@/components/site/LocalizedLink";
import { Packages } from "@/components/site/PortfolioSales";
import { PROSE } from "@/components/site/prose";
import { renderBody } from "@/lib/articles";
import { ARTICLES_COPY } from "@/lib/content/articles";
import { COMMON } from "@/lib/content/common";
import { DETAIL_PAGES, detailLinks, type DetailEntry, type DetailKind } from "@/lib/content/detail";
import { IMG } from "@/lib/images";
import type { Lang } from "@/lib/locales";
import { whatsappUrl } from "@/lib/site";

const HUB_PATH: Record<DetailKind, string> = {
  services: "/services",
  products: "/products",
  industries: "/industries",
  work: "/work",
};

/** One template for every service, product, industry and case-study page. */
export function DetailPage({
  entry,
  lang,
  articles = [],
}: {
  entry: DetailEntry;
  lang: Lang;
  /** Articles that link to this page. */
  articles?: { href: string; name: string; summary: string }[];
}) {
  const d = entry[lang];
  const t = COMMON[lang].detail;
  const c = COMMON[lang];
  const hub = HUB_PATH[entry.kind];
  const contactHref = entry.interest ? `/contact?interest=${entry.interest}` : "/contact";

  // Max 4 per group: a pick, not a copy of the menu.
  const picks = (kind: DetailKind) => {
    const own: string[] = entry.related[kind] ?? [];
    if (kind !== "services") return own;
    // added services that name this one come first, so a new service is linked from the start
    const back = DETAIL_PAGES.services
      .filter((e) => e.custom && e.related.services?.some((s) => s === entry.slug))
      .map((e) => e.slug);
    const list = [...new Set([...back.slice(0, 2), ...own])].filter((s) => s !== entry.slug);
    if (list.length || !entry.custom) return list;
    return DETAIL_PAGES.services.map((e) => e.slug).filter((s) => s !== entry.slug);
  };
  const related = (["services", "industries", "products", "work"] as const)
    .map((kind) => ({ kind, links: detailLinks(kind, lang, picks(kind).slice(0, 4)) }))
    .filter((g) => g.links.length > 0);
  // Background alternates over the sections actually rendered (industries have no process).
  let n = 0;
  const tone = () => (n++ % 2 === 0 ? "tint" : "plain") as "tint" | "plain";
  const pad = "py-14 lg:py-20";

  return (
    <>
      <nav
        aria-label={COMMON[lang].breadcrumb}
        className="relative z-10 mx-auto -mb-6 max-w-7xl px-4 pt-6 sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <li>
            <LocalizedLink href="/" className="hover:text-primary">
              {t.home}
            </LocalizedLink>
          </li>
          <li aria-hidden>/</li>
          <li>
            <LocalizedLink href={hub} className="hover:text-primary">
              {c.nav[hub as keyof typeof c.nav]}
            </LocalizedLink>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-foreground/80">
            {d.name}
          </li>
        </ol>
      </nav>

      <PageHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        intro={d.hero.intro}
        support={d.hero.support && <span className="hidden sm:block">{d.hero.support}</span>}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta href={contactHref}>{d.cta.button}</Cta>
            <Cta href={whatsappUrl(lang)} variant="outline" icon="whatsapp">
              {c.cta.whatsapp}
            </Cta>
          </div>
        }
        visual={
          <Visual
            src={IMG[entry.image]}
            alt={d.name}
            priority
            className="mx-auto hidden max-w-md lg:block"
          />
        }
      />

      {d.body && (
        <section className="py-10 lg:py-14">
          <Container className="max-w-3xl">
            <div className={PROSE}>
              {Markdoc.renderers.react(renderBody(Markdoc.parse(d.body), lang), React, {
                components: { ArticleImage: () => null },
              })}
            </div>
          </Container>
        </section>
      )}

      {/* ---------- Problem ---------- */}
      {d.problem.points.length > 0 && (
        <Section tone={tone()} className={pad}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <SectionHeading
              eyebrow={d.problem.eyebrow}
              title={d.problem.title}
              intro={d.problem.intro}
            />
            <Reveal>
              <CheckList items={d.problem.points} className="card-surface p-6 sm:p-8" />
            </Reveal>
          </div>
        </Section>
      )}

      {/* ---------- Offer ---------- */}
      {d.offer.items.length > 0 && (
        <Section tone={tone()} className={pad}>
          <SectionHeading eyebrow={d.offer.eyebrow} title={d.offer.title} intro={d.offer.intro} />
          <div
            className={`mt-12 grid gap-4 sm:grid-cols-2 ${d.offer.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
          >
            {d.offer.items.map((item) => (
              <Reveal key={item.title} className="card-surface h-full p-6">
                <h3 className="text-lg font-bold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </Reveal>
            ))}
          </div>
          {d.chips && (
            <Reveal className="mt-10">
              <p className="mb-3 text-sm font-semibold text-foreground/80">{d.chips.label}</p>
              <Chips items={d.chips.items} />
            </Reveal>
          )}
        </Section>
      )}

      {/* ---------- Packages (content page only: Zakeri 28 Nov 2026, highlight the packages) ---------- */}
      {entry.slug === "content-social-media" && (
        <>
          <Packages />
          <Section tone="plain" className="py-6 lg:py-6">
            <div className="flex flex-wrap gap-3">
              <Cta href="/portfolio">{t.packagesLinks.samples}</Cta>
              <Cta href="/prices" variant="outline">
                {t.packagesLinks.prices}
              </Cta>
            </div>
          </Section>
        </>
      )}
      {entry.slug === "meta-ads" && (
        <Section tone="plain" className="py-6 lg:py-6">
          <Cta href="/prices#ads" variant="outline">
            {t.packagesLinks.prices}
          </Cta>
        </Section>
      )}

      {entry.slug === "lead-generation" && (
        <LeadPackages lang={lang} contactHref={contactHref} tone={tone()} />
      )}

      {/* ---------- Process ---------- */}
      {d.process && (
        <Section tone={tone()} className={pad}>
          <SectionHeading eyebrow={d.process.eyebrow} title={d.process.title} />
          <Steps items={d.process.steps} className="mt-12" />
        </Section>
      )}

      {/* ---------- Outcomes ---------- */}
      {d.outcomes.items.length > 0 && (
        <Section tone={tone()} className={pad}>
          <SectionHeading eyebrow={d.outcomes.eyebrow} title={d.outcomes.title} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.outcomes.items.map((item, i) => (
              <Reveal key={item.title} className="card-surface h-full p-6">
                <span className="text-sm font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-bold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* ---------- Related (internal linking) ---------- */}
      {related.length > 0 && (
        <Section tone={tone()} className={pad}>
          <div className="space-y-10">
            {related.map((g) => (
              <div key={g.kind}>
                <h2 className="text-xl font-bold">{t.related[g.kind]}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <LocalizedLink
                        href={l.href}
                        className="group card-surface flex h-full items-start justify-between gap-4 p-4 transition hover:border-primary/40"
                      >
                        <span>
                          <span className="block font-semibold">{l.name}</span>
                          <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                            {l.summary}
                          </span>
                        </span>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                      </LocalizedLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {articles.length > 0 && (
        <Section tone={tone()} className={pad}>
          <h2 className="text-xl font-bold">{ARTICLES_COPY[lang].related}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {articles.map((a) => (
              <li key={a.href}>
                <LocalizedLink
                  href={a.href}
                  className="card-surface flex h-full flex-col p-4 transition hover:border-primary/40"
                >
                  <span className="font-semibold">{a.name}</span>
                  <span className="mt-1 line-clamp-3 text-sm leading-snug text-muted-foreground">
                    {a.summary}
                  </span>
                </LocalizedLink>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* ---------- FAQ ---------- */}
      {d.faq.length > 0 && (
        <Section tone={tone()} className={pad}>
          <SectionHeading eyebrow={t.faqEyebrow} title={t.faq} />
          <div className="mt-10 max-w-4xl">
            <Faq items={d.faq} />
          </div>
        </Section>
      )}

      <FinalCta
        eyebrow={c.cta.discussShort}
        title={d.cta.title}
        text={d.cta.text}
        primaryHref={contactHref}
      />
    </>
  );
}

/** Card grid used by the hubs (/services, /products, /industries) and the Work case-study list. */
export function DetailCards({ kind, lang, cta }: { kind: DetailKind; lang: Lang; cta: string }) {
  const links = detailLinks(kind, lang);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((l) => (
        <Reveal key={l.href} className="h-full">
          <LocalizedLink
            href={l.href}
            className="group card-surface flex h-full flex-col p-6 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]"
          >
            <h3 className="text-lg font-bold leading-snug">{l.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{l.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              {cta} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </span>
          </LocalizedLink>
        </Reveal>
      ))}
    </div>
  );
}
