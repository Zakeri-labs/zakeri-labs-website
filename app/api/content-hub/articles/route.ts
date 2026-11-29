import { checkSignature, contentHubEnv, json, notFound, serverError } from "@/lib/content-hub/env";
import { handleArticleList } from "@/lib/content-hub/handlers";

export const dynamic = "force-dynamic";

/** content-hub article list (contract §4), signed with the read key. */
export async function GET(req: Request) {
  const env = contentHubEnv();
  if (!env) return notFound();
  try {
    const denied = await checkSignature(req, "", env.readKeys);
    if (denied) return denied;
    return json(await handleArticleList(new URL(req.url), env.config));
  } catch (err) {
    return serverError("articles", err);
  }
}
