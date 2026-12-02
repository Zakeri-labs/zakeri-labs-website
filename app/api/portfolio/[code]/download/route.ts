import { getPublishedVideo, signDownload } from "@/lib/videos";

export const dynamic = "force-dynamic";

/**
 * Saves a published sample's video file (sellers keep reels in their phone gallery to send on WhatsApp):
 * redirects to a short-lived R2 link that tells the browser to download, not play.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const v = await getPublishedVideo(code);
  const name = `IDRAK-${v?.code ?? "sample"}.mp4`;
  const url = v?.src ? signDownload(v.src, name) : null;
  if (!url) return Response.json({ error: "not found" }, { status: 404 });
  return new Response(null, {
    status: 302,
    headers: { location: url, "cache-control": "no-store" },
  });
}
