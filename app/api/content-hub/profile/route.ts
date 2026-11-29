import { checkSignature, contentHubEnv, json, notFound, serverError } from "@/lib/content-hub/env";
import { buildProfile } from "@/lib/content-hub/profile";

export const dynamic = "force-dynamic";

/** content-hub site profile (contract §5), signed with the read key. */
export async function GET(req: Request) {
  const env = contentHubEnv();
  if (!env) return notFound();
  try {
    const denied = await checkSignature(req, "", env.readKeys);
    if (denied) return denied;
    return json({ status: 200, body: await buildProfile() });
  } catch (err) {
    return serverError("profile", err);
  }
}
