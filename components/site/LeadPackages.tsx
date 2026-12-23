"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import { Cta, Section, SectionHeading } from "@/components/site/blocks";
import { prefersReducedMotion } from "@/components/site/motion";
import { PATIENT_PACKAGES } from "@/lib/content/detail/lead-generation";
import type { Lang } from "@/lib/locales";
import { cn } from "@/lib/utils";

const COPY = {
  en: {
    eyebrow: "Medical Lead Generation",
    title: "Choose Your Patient Package.",
    intro:
      "A set number of real patient inquiries (WhatsApp contacts). The bigger the package, the lower our fee per inquiry. The ad budget paid to Meta is separate.",
    patients: "patient inquiries",
    each: "OMR per inquiry",
    currency: "OMR",
    best: "Best value",
    cta: "Ask about our packages",
    slides: "Medical Lead Generation explained in three pictures",
    alt: [
      "Get more patients for your clinic: Meta ads send interested patients to your WhatsApp",
      "How it works: targeted ads, patient messages on WhatsApp, booked appointments",
      "Patient packages from 50 inquiries for 50 OMR to 1,000 for 500 OMR",
    ],
  },
  ar: {
    eyebrow: "استقطاب المرضى للعيادات",
    title: "اختر باقة المرضى.",
    intro:
      "عدد محدد من استفسارات المرضى الحقيقية (تواصل عبر واتساب). كلما كبرت الباقة قلّت أتعابنا لكل استفسار. ميزانية الإعلان المدفوعة لميتا منفصلة.",
    patients: "استفسار مريض",
    each: "ر.ع لكل استفسار",
    currency: "ر.ع",
    best: "الأوفر",
    cta: "اسأل عن الباقات",
    slides: "شرح الخدمة في ثلاث صور",
    alt: [
      "مرضى أكثر لعيادتك: إعلانات ميتا ترسل المهتمين إلى واتساب",
      "كيف تعمل: إعلانات موجّهة، ثم رسائل المرضى على واتساب، ثم مواعيد محجوزة",
      "باقات المرضى من 50 استفساراً بـ 50 ر.ع إلى 1000 بـ 500 ر.ع",
    ],
  },
};

/** The explanation pictures: swipeable, and moving on by itself until the visitor touches it. */
function Slides({ t }: { t: (typeof COPY)["en"] }) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = row.current;
    if (!el || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      const card = el.firstElementChild as HTMLElement;
      const end = el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft) < 4;
      const dir = getComputedStyle(el).direction === "rtl" ? -1 : 1;
      el.scrollTo({
        left: end ? 0 : el.scrollLeft + dir * (card.offsetWidth + 16),
        behavior: "smooth",
      });
    }, 7000);
    const stop = () => window.clearInterval(id);
    el.addEventListener("pointerdown", stop, { once: true });
    el.addEventListener("focus", stop, { once: true });
    el.addEventListener("wheel", stop, { once: true, passive: true });
    return stop;
  }, []);
  return (
    <div
      ref={row}
      role="group"
      aria-label={t.slides}
      tabIndex={0}
      className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-2xl pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {t.alt.map((alt, i) => (
        <Image
          key={alt}
          src={`/images/lead-gen/clinic-${i + 1}.webp`}
          alt={alt}
          width={529}
          height={533}
          sizes="(min-width: 1024px) 420px, 85vw"
          className="h-auto w-[85%] shrink-0 snap-start rounded-2xl sm:w-[420px] lg:w-[calc((100%-2rem)/3)]"
        />
      ))}
    </div>
  );
}

export function LeadPackages({
  lang,
  contactHref,
  tone,
}: {
  lang: Lang;
  contactHref: string;
  tone: "tint" | "plain";
}) {
  const t = COPY[lang];
  return (
    <Section id="medical" tone={tone} className="py-14 lg:py-20">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PATIENT_PACKAGES.map((p, i) => {
          const best = i === PATIENT_PACKAGES.length - 1;
          return (
            <li
              key={p.patients}
              className={cn(
                "card-surface flex flex-col items-center p-6 text-center",
                best && "border-primary/60 sm:col-span-2 lg:col-span-1",
              )}
            >
              <h3 className="text-3xl font-extrabold">{p.patients.toLocaleString("en-US")}</h3>
              <p className="text-sm text-muted-foreground">{t.patients}</p>
              <p className="mt-4 text-xl font-bold text-primary">
                {p.omr} {t.currency}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                <span dir="ltr">{(p.omr / p.patients).toFixed(3)}</span> {t.each}
              </p>
              {best && (
                <span className="mt-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                  {t.best}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-6">
        <Cta href={contactHref}>{t.cta}</Cta>
      </div>
      <Slides t={t} />
    </Section>
  );
}
