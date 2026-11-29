import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

import { ARTICLES_TAG } from "@/lib/articles";

export const dynamic = "force-dynamic";

/** Tags the admin panel may refresh after a save. */
const TAGS = new Set([ARTICLES_TAG, "site-content"]);

const digest = (s: string) => createHash("sha256").update(s).digest();

/**
 * On-demand revalidation, called by admin.omanai.tech after it saves to the CRM Supabase.
 * POST { tags: ["articles" | "site-content"] } with `Authorization: Bearer $SITE_REVALIDATE_SECRET`.
 */
export async function POST(req: Request) {
  const secret = process.env.SITE_REVALIDATE_SECRET;
  const sent = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  // hashes have equal length, so the comparison is constant-time without leaking the secret's length
  if (!secret || secret.length < 32 || !timingSafeEqual(digest(sent), digest(secret)))
    return Response.json({ ok: false }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { tags?: unknown } | null;
  const tags = Array.isArray(body?.tags) ? body.tags.filter((t): t is string => TAGS.has(t)) : [];
  if (!tags.length) return Response.json({ ok: false, error: "no known tag" }, { status: 400 });
  for (const t of tags) revalidateTag(t);
  return Response.json({ ok: true, revalidated: tags });
}
