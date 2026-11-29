import {
  CtaPair,
  FinalCta,
  PageHero,
  Section,
  SectionHeading,
  Visual,
} from "@/components/site/blocks";
import { DetailCards } from "@/components/site/pages/DetailPage";
import { IMG } from "@/lib/images";
import { INDUSTRIES_HUB } from "@/lib/content/industries";
import type { Lang } from "@/lib/locales";

export function IndustriesPage({ lang }: { lang: Lang }) {
  const t = INDUSTRIES_HUB[lang];
  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        intro={t.intro}
        actions={<CtaPair />}
        visual={<Visual src={IMG.oman} alt={t.title} priority className="mx-auto max-w-md" />}
      />
      <Section tone="tint">
        <SectionHeading title={t.listTitle} intro={t.listIntro} />
        <div className="mt-12">
          <DetailCards kind="industries" lang={lang} cta={t.cta} />
        </div>
      </Section>
      <FinalCta eyebrow={t.eyebrow} title={t.finalTitle} text={t.finalText} />
    </>
  );
}
