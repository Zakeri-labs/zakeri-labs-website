"use client";

import { useEffect, useState } from "react";
import { Info, MessageCircle } from "lucide-react";

import { Cta, PageHero, Reveal, Section, SectionHeading } from "@/components/site/blocks";
import { Packages, wa } from "@/components/site/PortfolioSales";
import { PRICES } from "@/lib/content/prices";
import { useCopy } from "@/lib/i18n";
import { track } from "@/lib/track";

/** /prices: one link a seller can send a client (packages, Meta ads, page management, filming). */
export function PricesPage() {
  const t = useCopy(PRICES);
  // ?ref=<seller> (e.g. ?ref=Hajisha): the WhatsApp messages say who shared the link; read after mount so the page stays static
  const [ref, setRef] = useState("");
  useEffect(() => {
    const r = new URLSearchParams(location.search)
      .get("ref")
      ?.replace(/[^\p{L}\p{N} ._-]/gu, "")
      .slice(0, 40);
    if (r) setRef(r);
  }, []);
  const via = ref ? t.via.replace("{name}", ref) : "";

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        support={<p className="text-2xl font-extrabold text-foreground">{t.hero.from}</p>}
        actions={
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Cta href={wa(t.hero.whatsappText + via)} icon="whatsapp">
                {t.hero.primary}
              </Cta>
              <Cta
                href="/portfolio"
                variant="outline"
                icon="none"
                className="hidden sm:inline-flex"
              >
                {t.hero.secondary}
              </Cta>
            </div>
            <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-label={t.hero.eyebrow}>
              {t.jump.map((j) => (
                <a
                  key={j.href}
                  href={j.href}
                  className="shrink-0 rounded-full border border-border bg-white/[0.04] px-4 py-2 text-sm font-medium transition hover:border-primary/60"
                >
                  {j.label}
                </a>
              ))}
            </nav>
          </div>
        }
      />

      <Packages suffix={via} className="scroll-mt-20 pb-6 lg:pb-8" />
      <Section tone="tint" className="pb-10 pt-0 lg:pb-14 lg:pt-0">
        <p className="card-surface flex gap-2.5 p-4 text-sm leading-relaxed text-foreground/80 sm:p-5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {t.packagesNote}
        </p>
      </Section>

      {t.groups.map((g, gi) => (
        <Section
          key={g.id}
          id={g.id}
          tone={gi % 2 ? "tint" : "plain"}
          className="scroll-mt-20 py-10 lg:py-14"
        >
          <SectionHeading eyebrow={g.eyebrow} title={g.title} intro={g.intro} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {g.items.map((item) => (
              <li
                key={item.name}
                data-reveal
                className="card-surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <span className="font-semibold leading-snug">{item.name}</span>
                <span className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  {item.price ? (
                    <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                      <span className="text-3xl font-extrabold" dir="ltr">
                        {item.price}
                      </span>
                      <span className="text-sm font-semibold">{t.currency}</span>
                      <span className="text-sm text-muted-foreground">/ {item.unit}</span>
                    </span>
                  ) : (
                    <span className="text-lg font-semibold text-foreground/80">{item.unit}</span>
                  )}
                  <a
                    href={wa(t.itemWhatsappText.replace("{name}", item.name) + via)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.ask}: ${item.name}`}
                    onClick={() =>
                      track("price_item_whatsapp_clicked", { group: g.id, item: item.name })
                    }
                    className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-border bg-white/[0.04] px-4 text-sm font-semibold transition hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <MessageCircle className="h-4 w-4" /> {t.ask}
                  </a>
                </span>
              </li>
            ))}
          </ul>
          {g.note && (
            <p className="mt-4 flex gap-2 text-sm text-foreground/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {g.note}
            </p>
          )}
        </Section>
      ))}

      <Section className="py-10 lg:py-14">
        <Reveal className="card-surface mx-auto max-w-3xl p-6 text-center sm:p-10">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">{t.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground sm:text-lg">
            {t.cta.text}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta href={wa(t.hero.whatsappText + via)} icon="whatsapp">
              {t.cta.button}
            </Cta>
            <Cta href="/portfolio" variant="outline" icon="none">
              {t.cta.portfolio}
            </Cta>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
