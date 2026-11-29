import { NextResponse, type NextRequest } from "next/server";

/**
 * Redirects edited in the admin panel (admin.omanai.tech → redirects), row 'redirects' of site_content in
 * the CRM Supabase. Exact paths; the query string is kept. Host and /fa rules stay in next.config.ts.
 * ponytail: one list per edge instance, re-read every 60 s; the last good list is kept when a read fails.
 */
type Redirect = { from: string; to: string; permanent: boolean };

let cache: { at: number; map: Map<string, Redirect> } | null = null;
let inflight: Promise<void> | null = null;
const TTL = 60_000;

/** Path without query and trailing slash: the key both sides are compared on. */
const norm = (p: string) => p.split("?")[0].replace(/(.)\/$/, "$1");
const FROM = /^\/[\w\-/]*$/;
// "//host" or "/\host" would leave the site while looking like a path
const TO = /^(\/(?![/\\])|https:\/\/)\S*$/;

async function load(): Promise<void> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    const res = await fetch(`${url}/rest/v1/site_content?select=value&id=eq.redirects`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(1500),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = (await res.json()) as { value?: { items?: Redirect[] } }[];
    const items = (rows[0]?.value?.items ?? []).filter(
      (r) =>
        typeof r?.from === "string" &&
        FROM.test(r.from) &&
        typeof r.to === "string" &&
        TO.test(r.to),
    );
    const froms = new Set(items.map((r) => norm(r.from)));
    // a target that is itself a source would loop (a→a, a→b→a): such rows are left out
    const safe = items.filter((r) => r.to.startsWith("https://") || !froms.has(norm(r.to)));
    cache = { at: Date.now(), map: new Map(safe.map((r) => [norm(r.from), r])) };
  } catch (err) {
    console.error("[redirects] read failed:", err);
    // keep serving the last good list; try again in 60 s
    cache = { at: Date.now(), map: cache?.map ?? new Map() };
  }
}

/** The list; a stale one is served at once while one shared read refreshes it. */
async function redirects(): Promise<Map<string, Redirect>> {
  if (!cache || Date.now() - cache.at >= TTL) {
    inflight ??= load().finally(() => (inflight = null));
    if (!cache) await inflight;
  }
  return cache?.map ?? new Map();
}

export async function middleware(req: NextRequest) {
  const r = (await redirects()).get(norm(req.nextUrl.pathname));
  if (!r) return NextResponse.next();
  const to = new URL(r.to, req.nextUrl);
  if (!r.to.includes("?")) to.search = req.nextUrl.search;
  return NextResponse.redirect(to, r.permanent ? 301 : 302);
}

// Pages only: no API, Next internals, Keystatic or files with an extension.
export const config = {
  matcher: ["/((?!api/|_next/|keystatic|images/|clients/|.*\\.[a-zA-Z0-9]+$).*)"],
};
