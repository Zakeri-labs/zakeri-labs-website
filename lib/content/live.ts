import "server-only";
// installs the {{phone}}/{{email}}… resolver before any page copy is read
import "@/lib/site";

import { cache } from "react";

import { ABOUT } from "@/lib/content/about";
import { ARTICLES_COPY } from "@/lib/content/articles";
import { ERRORS } from "@/lib/content/errors";
import { INDUSTRIES_HUB } from "@/lib/content/industries";
import { PROJECTS_COPY } from "@/lib/content/projects";
import { SITE_COPY } from "@/lib/content/site-info";
import { COMMON } from "@/lib/content/common";
import { CONTACT } from "@/lib/content/contact";
import { DELETION } from "@/lib/content/deletion";
import { DETAIL_PAGES, setCustomServices } from "@/lib/content/detail";
import { HOME } from "@/lib/content/home";
import { HOW } from "@/lib/content/how";
import {
  DEFAULT_COPY,
  flatten,
  setSnapshot,
  type PageOverride,
  type Snapshot,
} from "@/lib/content/overrides";
import { PORTFOLIO } from "@/lib/content/portfolio";
import { PRICES } from "@/lib/content/prices";
import { PRIVACY } from "@/lib/content/privacy";
import { PRODUCTS } from "@/lib/content/products";
import { SERVICES } from "@/lib/content/services";
import { TERMS } from "@/lib/content/terms";
import { WORK } from "@/lib/content/work";
import { DEFAULT_CLIENTS } from "@/lib/clients";
import { DEFAULT_PROJECTS } from "@/lib/projects";
import type { Lang } from "@/lib/locales";
import { createPageMetadata, PUBLIC_PAGE_PATHS, type PublicPage } from "@/lib/seo";

/**
 * The site's editable copy from the CRM Supabase (table site_content; schema in supabase/migrations).
 * Every server entry point awaits `loadSiteContent()` before it reads any page copy; the shell passes the
 * result to SiteContentProvider for the browser. Cached for an hour and refreshed at once when the admin
 * panel saves (POST /api/revalidate, tag "site-content").
 *
 * The database is the source of the text: once a page is stored, a later change of that text in the code does
 * not show (the stored string differs from the new default and wins). Change copy in the admin panel, or
 * update the site_content row together with the code. Lists are stored by index ("faq.2.a"): inserting or
 * reordering items in the code needs the same move in the row.
 * ponytail: one snapshot per server instance; a save landing mid-render can mix old and new copy in that one
 * render, the next revalidate heals it.
 */
export const SITE_CONTENT_TAG = "site-content";

// importing a module registers its default copy; listing them keeps the bundler from dropping any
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
void [DETAIL_PAGES, ARTICLES_COPY, ERRORS, INDUSTRIES_HUB, PROJECTS_COPY, SITE_COPY];

const LANGS = ["en", "ar"] as const;

function buildDefault(id: string): Record<Lang, Record<string, string>> {
  const copy = Object.fromEntries(LANGS.map((l) => [l, flatten(DEFAULT_COPY[id]?.[l])])) as Record<
    Lang,
    Record<string, string>
  >;
  if (id in PUBLIC_PAGE_PATHS)
    for (const l of LANGS) {
      const m = createPageMetadata(id as PublicPage, l);
      // hub titles and descriptions live in lib/seo.tsx; they are edited under the same two keys as money pages
      copy[l] = {
        "seo.title": (m.title as { absolute: string }).absolute,
        "seo.description": m.description ?? "",
        "seo.ogTitle": String(m.openGraph?.title ?? ""),
        "seo.ogDescription": m.openGraph?.description ?? "",
        ...copy[l],
      };
    }
  return copy;
}

const DEFAULTS = new Map<string, Record<Lang, Record<string, string>>>();

/** Every string of a page as written in the code: what the panel calls the default, and the seed. Constant. */
export const defaultCopy = (id: string) =>
  DEFAULTS.get(id) ?? DEFAULTS.set(id, buildDefault(id)).get(id)!;

/** A stored page minus what equals the code: only real differences reach the pages and the browser. */
function difference(id: string, v: PageOverride): PageOverride | null {
  const base = defaultCopy(id);
  const out: PageOverride = {};
  for (const l of LANGS) {
    const changed = Object.fromEntries(
      Object.entries(v[l] ?? {}).filter(
        ([k, text]) => typeof text === "string" && text !== base[l][k],
      ),
    );
    if (Object.keys(changed).length) out[l] = changed;
  }
  if (v.rows && Object.keys(v.rows).length) out.rows = v.rows;
  if (v.noindex) out.noindex = true;
  if (v.canonical?.trim()) out.canonical = v.canonical;
  if (v.ogImage?.trim()) out.ogImage = v.ogImage;
  return Object.keys(out).length ? out : null;
}

/** JSON with sorted keys (jsonb does not keep key order). */
const stable = (v: unknown): string =>
  Array.isArray(v)
    ? `[${v.map(stable).join(",")}]`
    : v && typeof v === "object"
      ? `{${Object.keys(v)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`)
          .join(",")}}`
      : JSON.stringify(v ?? null);

let last: { key: string; snap: Snapshot } | null = null;

export const loadSiteContent = cache(async (): Promise<Snapshot> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return {}; // local dev without the CRM: the code's copy
  const res = await fetch(
    `${url}/rest/v1/site_content?select=id,value&id=not.in.(redirects,chat)`,
    {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      // saves revalidate the tag at once; the hour is only a safety net
      next: { revalidate: 3600, tags: [SITE_CONTENT_TAG] },
      signal: AbortSignal.timeout(8000),
    },
  );
  // Throwing keeps the last good ISR page instead of caching the code's copy during a Supabase blip.
  if (!res.ok) throw new Error(`site_content: HTTP ${res.status}`);
  const rows = (await res.json()) as { id: string; value: Record<string, unknown> }[];
  const snap: Snapshot = {};
  const isService = (id: string) => id.startsWith("_service/");
  setCustomServices(
    rows.filter((r) => isService(r.id)).map((r) => ({ slug: r.id.slice(9), value: r.value })),
    rows.find((r) => r.id === "_servicemenu")?.value.order,
  );
  for (const r of rows) {
    if (r.id === "_images") {
      if (Object.keys(r.value).length) (snap as Record<string, unknown>)._images = r.value;
      continue;
    }
    // stored lists (projects, client logos) replace the code's whole; equal to the code: nothing to send
    if (r.id === "_projects" || r.id === "_clients") {
      const base = r.id === "_projects" ? DEFAULT_PROJECTS : DEFAULT_CLIENTS;
      if (stable(r.value.items) !== stable(base)) (snap as Record<string, unknown>)[r.id] = r.value;
      continue;
    }
    if (!(r.id in DEFAULT_COPY) && !(r.id in PUBLIC_PAGE_PATHS)) continue; // only page copy reaches pages and browsers
    const d = difference(r.id, r.value as PageOverride);
    if (d) snap[r.id] = d;
  }
  // the same content keeps the same object, so memoized copies stay valid
  const k = JSON.stringify(snap);
  if (last?.key !== k) last = { key: k, snap };
  setSnapshot(last.snap);
  return last.snap;
});

/**
 * The chatbot's instructions (row 'chat', edited by the owners only). `{{phone}}` and `{{knowledge}}` are
 * filled in by app/api/chat. Server only: never part of the browser snapshot.
 */
export async function loadChatPrompt(): Promise<string | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/site_content?select=value&id=eq.chat`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 3600, tags: [SITE_CONTENT_TAG] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const prompt = ((await res.json()) as { value?: { prompt?: unknown } }[])[0]?.value?.prompt;
    return typeof prompt === "string" && prompt.includes("{{knowledge}}") ? prompt : null;
  } catch {
    return null;
  }
}
