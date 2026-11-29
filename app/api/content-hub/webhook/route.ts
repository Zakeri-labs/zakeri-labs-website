import { checkSignature, contentHubEnv, json, notFound, serverError } from "@/lib/content-hub/env";
import { handleWebhook } from "@/lib/content-hub/handlers";

/** Downloads the images and writes one GitHub commit. */
export const maxDuration = 60;
export const dynamic = "force-dynamic";

/** content-hub deliveries (contract §6), signed with the webhook key. See lib/content-hub/handlers.ts. */
export async function POST(req: Request) {
  const env = contentHubEnv();
  if (!env) return notFound();
  try {
    // The signature covers the raw bytes, so the body is read once as text.
    const raw = await req.text();
    const denied = await checkSignature(req, raw, env.webhookKeys);
    if (denied) return denied;
    return json(await handleWebhook(raw, env.config));
  } catch (err) {
    return serverError("webhook", err);
  }
}
