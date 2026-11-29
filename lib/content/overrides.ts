import type { Lang } from "@/lib/locales";

/**
 * Page copy edited in the admin panel (admin.omanai.tech → سایت → صفحه‌ها). The text lives in the CRM Supabase,
 * table site_content, one row per page id with every string of the page (seeded from this code). The code
 * keeps each page's structure (lists, images, icons) and its first text; what visitors see is the database's.
 * lib/content/live.ts reads the rows (cached, revalidated on save) and hands this module only the strings that
 * differ from the code: `setSnapshot` on the server before rendering, and SiteContentProvider in the browser.
 *
 * Shape: { "<page id>": { en: { "<dot.path>": "text" }, ar: {...}, noindex, canonical, ogImage } }.
 * A path names one string of that page's copy ("hero.title", "faq.2.a"); "seo.title" and "seo.description"
 * on a hub page override lib/seo.tsx. Unknown paths are ignored, so a renamed key never breaks the build.
 */
export type PageOverride = {
  en?: Record<string, string>;
  ar?: Record<string, string>;
  noindex?: boolean;
  canonical?: string;
  ogImage?: string;
  /** Lists whose length the panel changed: "faq" → 7. Rows are removed from the end or added as blank copies of the last row. */
  rows?: Record<string, number>;
};

export type Snapshot = Record<string, PageOverride>;

/** What differs from the code, per page id; the same for every visitor, so one per server instance. */
let ALL: Snapshot = {};
let version = 0;

/** Installs a newer snapshot (no-op for the same object, so memoized copies stay valid). */
export function setSnapshot(next: Snapshot) {
  if (next === ALL) return;
  ALL = next;
  version++;
}

/**
 * Company facts written as {{phone}}, {{email}}, {{officeAddress}}… inside page copy are filled in on every read,
 * so changing the «site» page updates every page that mentions them. lib/site.ts installs the resolver.
 */
let resolveToken: ((name: string, lang: Lang) => string | undefined) | null = null;
export function setTokenResolver(fn: (name: string, lang: Lang) => string | undefined) {
  resolveToken = fn;
  version++;
}

/** The same value with every {{token}} filled in; unchanged parts (and token-free values) keep their identity. */
function fill<T>(v: T, lang: Lang): T {
  if (typeof v === "string")
    return (
      v.includes("{{") && resolveToken
        ? v.replace(/\{\{(\w+)\}\}/g, (m, k: string) => resolveToken!(k, lang) ?? m)
        : v
    ) as T;
  if (Array.isArray(v)) {
    const out = v.map((x) => fill(x, lang));
    return (out.some((x, i) => x !== v[i]) ? out : v) as T;
  }
  if (isBag(v)) {
    let changed = false;
    const out = Object.fromEntries(
      Object.entries(v).map(([k, x]) => {
        const y = fill(x, lang);
        if (y !== x) changed = true;
        return [k, y];
      }),
    );
    return (changed ? out : v) as T;
  }
  return v;
}

/** A list stored whole in site_content (reserved rows "_projects", "_clients"), or undefined for the code's. */
export const listOverride = <T>(id: "_projects" | "_clients") =>
  ((ALL as Record<string, unknown>)[id] as { items?: T[] } | undefined)?.items;

/** Replacements for the key visuals in lib/images.ts, by image key (reserved entry "_images"). */
export const imageOverrides = () =>
  ((ALL as Record<string, unknown>)._images ?? {}) as Record<
    string,
    { src: string; width: number; height: number }
  >;

/** Every page's copy as written in the code, before overrides: what the panel shows as «پیش‌فرض». */
export const DEFAULT_COPY: Record<string, Record<Lang, unknown>> = {};

const isBag = (v: unknown): v is Record<string, unknown> =>
  !!v &&
  typeof v === "object" &&
  (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype);

/** Copies plain objects and arrays; anything else (images, functions) is shared as is. */
const clone = <T>(v: T): T =>
  Array.isArray(v)
    ? (v.map(clone) as T)
    : isBag(v)
      ? (Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])) as T)
      : v;

function set(root: unknown, path: string, value: string) {
  const keys = path.split(".");
  let at = root;
  for (const k of keys.slice(0, -1)) {
    if (!isBag(at) || !Object.hasOwn(at, k)) return;
    at = (at as Record<string, unknown>)[k];
  }
  const last = keys[keys.length - 1];
  // only an existing string is replaced: the page's structure stays the code's (plus rows the panel added)
  if (isBag(at) && typeof (at as Record<string, unknown>)[last] === "string")
    (at as Record<string, unknown>)[last] = value;
}

/** A copy of a list item with every string emptied: the shape of a row the panel adds. */
const blank = <T>(v: T): T =>
  typeof v === "string"
    ? ("" as T)
    : Array.isArray(v)
      ? (v.map(blank) as T)
      : isBag(v)
        ? (Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) as T)
        : v;

/** Makes the array at `path` exactly `n` long; anything that is not a non-empty array is left alone. */
function resize(root: unknown, path: string, n: number) {
  let at = root;
  for (const k of path.split(".")) {
    if (!isBag(at) || !Object.hasOwn(at, k)) return;
    at = (at as Record<string, unknown>)[k];
  }
  if (!Array.isArray(at) || !at.length || n < 1 || n > 40) return;
  const last = at[at.length - 1];
  while (at.length < n) at.push(blank(clone(last)));
  at.length = n;
}

function apply<T extends Record<Lang, unknown>>(copy: T, o: PageOverride | undefined): T {
  if (!o?.en && !o?.ar && !o?.rows) return copy;
  const out = clone(copy);
  for (const lang of ["en", "ar"] as const)
    for (const [path, n] of Object.entries(o.rows ?? {})) resize(out[lang], path, n);
  for (const lang of ["en", "ar"] as const)
    for (const [path, value] of Object.entries(o[lang] ?? {}))
      if (!path.startsWith("seo.") || isBag((out[lang] as Record<string, unknown>)?.seo))
        set(out[lang], path, value);
  return out;
}

/**
 * A page's `{ en, ar }` copy as visitors see it: each read gives the code's copy with the current snapshot
 * applied (memoized per snapshot). Getters, not values, so the copy follows the database without a redeploy.
 */
export function withOverrides<T extends Record<Lang, unknown>>(id: string, copy: T): T {
  DEFAULT_COPY[id] = copy;
  let memo: { v: number; out: T } | null = null;
  const current = () => {
    if (!memo || memo.v !== version) {
      const applied = apply(copy, ALL[id]);
      // the «site» row is where token values come from: filling it would read itself
      const en = id === "site" ? applied.en : fill(applied.en, "en");
      const ar = id === "site" ? applied.ar : fill(applied.ar, "ar");
      memo = {
        v: version,
        out: en === applied.en && ar === applied.ar ? applied : ({ ...applied, en, ar } as T),
      };
    }
    return memo.out;
  };
  const live = {} as T;
  for (const lang of ["en", "ar"] as const)
    Object.defineProperty(live, lang, { enumerable: true, get: () => current()[lang] });
  return live;
}

/** noindex, canonical, share image and (hub pages) SEO title and description of one page. */
export const pageMeta = (id: string) => {
  const o = ALL[id] ?? {};
  const text = (lang: Lang, key: string) => o[lang]?.[key]?.trim() || undefined;
  return {
    noindex: o.noindex || undefined,
    canonical: o.canonical?.trim() || undefined,
    ogImage: o.ogImage?.trim() || undefined,
    title: (lang: Lang) => text(lang, "seo.title"),
    description: (lang: Lang) => text(lang, "seo.description"),
    ogTitle: (lang: Lang) => text(lang, "seo.ogTitle"),
    ogDescription: (lang: Lang) => text(lang, "seo.ogDescription"),
  };
};

/** Every string of a copy object as "dot.path" → text. */
export function flatten(v: unknown, prefix = "", out: Record<string, string> = {}) {
  if (typeof v === "string") out[prefix] = v;
  else if (isBag(v))
    for (const [k, x] of Object.entries(v)) flatten(x, prefix ? `${prefix}.${k}` : k, out);
  return out;
}
