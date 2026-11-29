import "server-only";
import { NextResponse } from "next/server";

import { dbFromEnv } from "./store";
import { defaultSiteUrl, type Config, type Reply } from "./handlers";
import { parseKeys, verify, type Key } from "./signing";

/**
 * Environment of the content-hub connector. Until every value is set the routes answer 404, so deploying
 * this code changes nothing on the live site.
 *
 *   CONTENT_HUB_READ_KEYS      keyId:secret[,keyId:secret]  (article list + profile)
 *   CONTENT_HUB_WEBHOOK_KEYS   keyId:secret[,keyId:secret]  (deliveries)
 *   CONTENT_HUB_MEDIA_ORIGIN   https://<ref>.supabase.co — the only image source
 *   SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY   the CRM Supabase the site already uses (site_videos)
 */
export function contentHubEnv(): { readKeys: Key[]; webhookKeys: Key[]; config: Config } | null {
  const readKeys = parseKeys(process.env.CONTENT_HUB_READ_KEYS);
  const webhookKeys = parseKeys(process.env.CONTENT_HUB_WEBHOOK_KEYS);
  const media = process.env.CONTENT_HUB_MEDIA_ORIGIN?.trim();
  const db = dbFromEnv();
  if (!readKeys.length || !webhookKeys.length || !media || !db) return null;
  try {
    if (new URL(media).protocol !== "https:") return null;
  } catch {
    return null;
  }
  return { readKeys, webhookKeys, config: { db, mediaOrigin: media, siteUrl: defaultSiteUrl() } };
}

/**
 * Nonces seen in the last 10 minutes, per server instance. A signed request captured and replayed on
 * another instance inside the 5-minute window is accepted again: it rewrites the state that request
 * asked for (e.g. a replayed publish after an unpublish publishes again). Capturing one needs a TLS
 * break, so this is accepted.
 * ponytail: per-instance nonces; move them to a shared store (Redis SET NX EX) if that risk changes.
 */
const seen = new Map<string, number>();
async function claimNonce(keyId: string, nonce: string): Promise<boolean> {
  const now = Date.now();
  for (const [k, t] of seen) if (now - t > 600_000) seen.delete(k);
  const k = `${keyId}:${nonce}`;
  if (seen.has(k)) return false;
  seen.set(k, now);
  return true;
}

export const json = (reply: Reply) => NextResponse.json(reply.body, { status: reply.status });
export const notFound = () =>
  json({ status: 404, body: { ok: false, error: { code: "not_found", message: "Not found" } } });

/** 401 with no detail on any failed check (contract §2); the reason goes to the server log only. */
export async function checkSignature(
  req: Request,
  body: string,
  keys: Key[],
): Promise<NextResponse | null> {
  const result = await verify({
    method: req.method,
    url: req.url,
    headers: req.headers,
    body,
    keys,
    claimNonce,
  });
  if (result.ok) return null;
  console.warn("[content-hub] rejected request:", result.reason);
  return json({
    status: 401,
    body: { ok: false, error: { code: "unauthorized", message: "Unauthorized" } },
  });
}

export function serverError(where: string, err: unknown) {
  console.error(`[content-hub] ${where}:`, err);
  return json({
    status: 500,
    body: { ok: false, error: { code: "server_error", message: "Temporary failure, retry later" } },
  });
}
