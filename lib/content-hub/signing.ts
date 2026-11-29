import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Checks requests from content-hub, the central content panel (contract §2).
 *
 * Every call is HMAC-SHA256 signed. The signed text is five lines:
 *   METHOD \n PATH?QUERY \n TIMESTAMP \n NONCE \n hex(sha256(raw body))
 * and arrives as `X-Engine-Signature: v1=<hex>` beside the key id, timestamp
 * and nonce headers. Kept free of `@/` imports so `node --test` can load it.
 */

export const MAX_SKEW_SECONDS = 300;
/** How long a nonce is remembered; longer than the skew window on both sides. */
export const NONCE_TTL_SECONDS = 600;

export type Key = { keyId: string; secret: string };

/**
 * Parses `CONTENT_HUB_*_KEYS`: comma-separated `keyId:secret` pairs. More than
 * one pair is only there while a key is rotated. Secrets are base64url, so they
 * never contain `:` or `,`.
 */
export function parseKeys(raw: string | undefined): Key[] {
  return (raw ?? "")
    .split(",")
    .map((pair) => pair.trim())
    .filter((pair) => pair.includes(":"))
    .map((pair) => {
      const at = pair.indexOf(":");
      return { keyId: pair.slice(0, at).trim(), secret: pair.slice(at + 1).trim() };
    })
    .filter((k) => k.keyId && k.secret);
}

export function bodyHash(body: string | Uint8Array): string {
  return createHash("sha256").update(body).digest("hex");
}

export function signature(
  secret: string,
  method: string,
  pathWithQuery: string,
  timestamp: string,
  nonce: string,
  body: string | Uint8Array,
): string {
  const text = [method.toUpperCase(), pathWithQuery, timestamp, nonce, bodyHash(body)].join("\n");
  return "v1=" + createHmac("sha256", secret).update(text).digest("hex");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export type Verified = { ok: true; keyId: string } | { ok: false; reason: string };

/**
 * `url` must be the URL as received: the panel signs the path and query exactly
 * as it sent them, so nothing may be re-encoded. `claimNonce` returns false for
 * a nonce already seen; it runs only after the signature matches, so unsigned
 * traffic cannot fill the nonce table.
 */
export async function verify(input: {
  method: string;
  url: string;
  headers: Headers;
  body: string | Uint8Array;
  keys: Key[];
  claimNonce: (keyId: string, nonce: string) => Promise<boolean>;
  now?: number;
}): Promise<Verified> {
  const keyId = input.headers.get("x-engine-key-id")?.trim();
  const timestamp = input.headers.get("x-engine-timestamp")?.trim();
  const nonce = input.headers.get("x-engine-nonce")?.trim();
  const sig = input.headers.get("x-engine-signature")?.trim();
  if (!keyId || !timestamp || !nonce || !sig || nonce.length > 128)
    return { ok: false, reason: "missing_headers" };

  if (!/^\d{1,12}$/.test(timestamp)) return { ok: false, reason: "bad_timestamp" };
  const now = input.now ?? Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(timestamp)) > MAX_SKEW_SECONDS) return { ok: false, reason: "stale" };

  const secrets = input.keys.filter((k) => k.keyId === keyId).map((k) => k.secret);
  if (secrets.length === 0) return { ok: false, reason: "unknown_key" };

  const u = new URL(input.url);
  const path = u.pathname + u.search;
  if (
    !secrets.some((s) => same(sig, signature(s, input.method, path, timestamp, nonce, input.body)))
  ) {
    return { ok: false, reason: "bad_signature" };
  }
  if (!(await input.claimNonce(keyId, nonce))) return { ok: false, reason: "replayed" };
  return { ok: true, keyId };
}
