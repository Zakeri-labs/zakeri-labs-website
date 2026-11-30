"use client";

import { MessageCircle } from "lucide-react";

import { Cta, PageHero, Reveal, Section, SectionHeading } from "@/components/site/blocks";
import { Packages, wa } from "@/components/site/PortfolioSales";
import { PRICES } from "@/lib/content/prices";
import { useCopy } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** /prices: one link a seller can send a client (packages, Meta ads, page management, filming). */
export function PricesPage() {
  const t = useCopy(PRICES);
  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        intro={t.hero.intro}
        actions={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta href={wa(t.hero.whatsappText)} icon="whatsapp">
              {t.hero.primary}
            </Cta>
            <Cta href="/portfolio" variant="outline" icon="none">
              {t.hero.secondary}
            </Cta>
          </div>
        }
      />

      <Packages />

      {t.groups.map((g, gi) => (
        <Section key={g.id} id={g.id} tone={gi % 2 ? "tint" : "plain"} className="py-14 lg:py-20">
          <SectionHeading eyebrow={g.eyebrow} title={g.title} intro={g.intro} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10">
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
                    <span className="font-semibold text-primary">{item.unit}</span>
                  )}
                  <a
                    href={wa(t.itemWhatsappText.replace("{name}", item.name))}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.ask}: ${item.name}`}
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-white/[0.04] transition hover:border-primary/60",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    )}
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>
                </span>
              </li>
            ))}
          </ul>
          {g.note && <p className="mt-5 text-sm text-muted-foreground">{g.note}</p>}
        </Section>
      ))}

      <Section className="py-14 lg:py-20">
        <Reveal className="card-surface mx-auto max-w-3xl p-6 text-center sm:p-10">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">{t.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground sm:text-lg">
            {t.cta.text}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Cta href={wa(t.hero.whatsappText)} icon="whatsapp">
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
