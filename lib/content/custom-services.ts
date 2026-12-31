/**
 * Services added from the admin MCP (no deploy needed): one site_content row per service, id
 * "_service/<slug>", plus "_servicemenu" { order: [slug] } for the order of every service in the menu.
 * Pure (no `@/` imports) so it runs under `node --test`. A broken row is dropped, never thrown: every
 * page of the site builds its menu from this list.
 */
import type { DetailCopy, DetailEntry } from "./detail/types";

type Bag = Record<string, unknown>;
const bag = (v: unknown): Bag => (v && typeof v === "object" ? (v as Bag) : {});
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const strs = (v: unknown) =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

const WORDS = {
  en: {
    eyebrow: "IDRAK Services",
    brand: "IDRAK Oman",
    cta: {
      title: "Let’s talk about your project.",
      text: "Tell us what you need and we will propose the most practical way to start.",
      button: "Discuss Your Project",
    },
  },
  ar: {
    eyebrow: "خدمات إدراك",
    brand: "إدراك",
    cta: {
      title: "لنتحدّث عن مشروعك.",
      text: "أخبرنا بما تحتاج، ونقترح عليك الطريقة الأكثر عملية للبدء.",
      button: "ناقش مشروعك",
    },
  },
} as const;

function copy(v: unknown, lang: "en" | "ar"): DetailCopy | null {
  const c = bag(v);
  const name = str(c.name);
  const summary = str(c.summary);
  const body = str(c.body);
  if (!name || !summary || !body) return null;
  const empty = { eyebrow: "", title: "" };
  return {
    name,
    summary,
    body,
    seo: {
      title: str(c.seoTitle) || `${name} | ${WORDS[lang].brand}`,
      description: str(c.seoDescription) || summary,
    },
    hero: {
      eyebrow: WORDS[lang].eyebrow,
      title: str(c.title) || name,
      intro: str(c.intro) || summary,
    },
    problem: { ...empty, points: [] },
    offer: { ...empty, items: [] },
    outcomes: { ...empty, items: [] },
    faq: (Array.isArray(c.faq) ? c.faq : [])
      .map((f) => ({ q: str(bag(f).q), a: str(bag(f).a) }))
      .filter((f) => f.q && f.a),
    cta: WORDS[lang].cta,
  };
}

/** The stored row as a service page, or null when it is hidden or incomplete. */
export function customService(slug: string, value: unknown): DetailEntry | null {
  const v = bag(value);
  const en = copy(v.en, "en");
  const ar = copy(v.ar, "ar");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || v.hidden === true || !en || !ar) return null;
  return {
    kind: "services",
    slug,
    custom: true,
    image: (str(v.image) || "automation") as DetailEntry["image"],
    related: { services: strs(v.related) as DetailEntry["related"]["services"] },
    en,
    ar,
  };
}

/** Services named in `order` first, in that order; the rest keep their own. */
export function orderServices<T extends { slug: string }>(list: T[], order: unknown): T[] {
  const at = new Map(strs(order).map((s, i) => [s, i]));
  return [...list].sort((a, b) => (at.get(a.slug) ?? at.size) - (at.get(b.slug) ?? at.size));
}
