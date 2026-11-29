import "server-only";

/**
 * The CRM Supabase calls the content-hub connector needs (table site_articles, bucket site-articles;
 * schema in supabase/migrations). Service role, server only — the same key lib/videos.ts uses.
 */
export type Db = { url: string; key: string };

export const BUCKET = "site-articles";

export function dbFromEnv(): Db | null {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return url && key ? { url, key } : null;
}

/** Another write landed between our read and our write; the caller reads again. */
export class RowChanged extends Error {}

async function rest(db: Db, path: string, init: RequestInit = {}) {
  return fetch(`${db.url}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: db.key,
      Authorization: `Bearer ${db.key}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
}

async function rows<T>(db: Db, path: string): Promise<T[]> {
  const res = await rest(db, path);
  if (!res.ok) throw new Error(`site_articles read: HTTP ${res.status}`);
  return (await res.json()) as T[];
}

const enc = encodeURIComponent;

export const findBySlug = async <T>(db: Db, slug: string, select: string) =>
  (await rows<T>(db, `site_articles?select=${select}&slug=eq.${enc(slug)}`))[0] ?? null;

export const findByHub = async <T>(db: Db, hubId: string, select: string) =>
  (await rows<T>(db, `site_articles?select=${select}&hub_id=eq.${enc(hubId)}`))[0] ?? null;

export const listAll = <T>(db: Db, select: string) =>
  rows<T>(db, `site_articles?select=${select}&order=updated_at.asc,slug.asc`);

/** New row. A taken slug throws RowChanged: on the second try the caller sees who holds it. */
export async function insertRow(db: Db, row: Record<string, unknown>): Promise<void> {
  const res = await rest(db, "site_articles", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (res.status === 409) throw new RowChanged("slug taken");
  if (!res.ok) throw new Error(`site_articles insert: HTTP ${res.status}`);
}

/** Compare-and-set: writes only while hub_hash is still `expected`, else RowChanged. */
export async function updateRow(
  db: Db,
  slug: string,
  expected: string,
  patch: Record<string, unknown>,
): Promise<void> {
  const res = await rest(db, `site_articles?slug=eq.${enc(slug)}&hub_hash=eq.${enc(expected)}`, {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error(`site_articles update: HTTP ${res.status}`);
  if (((await res.json()) as unknown[]).length !== 1) throw new RowChanged("row changed");
}

/** Uploads (or keeps) an image; names are content hashes, so a repeat upload is harmless. */
export async function uploadImage(
  db: Db,
  path: string,
  bytes: Buffer,
  type: string,
): Promise<string> {
  const res = await fetch(`${db.url}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: {
      apikey: db.key,
      Authorization: `Bearer ${db.key}`,
      "Content-Type": type,
      "x-upsert": "true",
      "Cache-Control": "31536000",
    },
    body: new Uint8Array(bytes),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`image upload: HTTP ${res.status}`);
  return `${db.url}/storage/v1/object/public/${BUCKET}/${path}`;
}

export const publicImageUrl = (db: Db, path: string) =>
  `${db.url}/storage/v1/object/public/${BUCKET}/${path}`;
