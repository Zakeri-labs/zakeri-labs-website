/** Key visuals generated for IDRAK (gpt-image-2 / Gemini), all on the site navy. */
import { imageOverrides } from "@/lib/content/overrides";

import agent from "@/assets/images/agent.webp";
import aiVideo from "@/assets/images/ai-video.webp";
import approach from "@/assets/images/approach.webp";
import automation from "@/assets/images/automation.webp";
import clinic from "@/assets/images/clinic.webp";
import construction from "@/assets/images/construction.webp";
import content from "@/assets/images/content.webp";
import founder from "@/assets/images/founder.webp";
import hero from "@/assets/images/hero.webp";
import oman from "@/assets/images/oman.webp";
import products from "@/assets/images/products.webp";
import web from "@/assets/images/web.webp";
import whatsapp from "@/assets/images/whatsapp.webp";
import { PROJECT_IMAGES } from "@/lib/project-images";

// some places ask for a blur placeholder: one navy pixel stands in for it
const NAVY = "data:image/gif;base64,R0lGODlhAQABAIAAAAoNHQAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

/** A file in /public: share images and client logos (no build-time blur, so the navy pixel). */
const file = (src: string, width: number, height: number) => ({
  src,
  width,
  height,
  blurDataURL: NAVY,
});

/** Client logos (real clients only, Hossein 26 Nov 2026); names and order in HOME.clients, components/site/Clients.tsx. */
export const CLIENT_LOGOS = {
  clientRovellux: file("/clients/rovellux.webp", 455, 128),
  clientDarna: file("/clients/darna.webp", 335, 112),
  clientOrvello: file("/clients/orvello.webp", 193, 120),
  clientSunriseGlobal: file("/clients/sunrise-global.svg", 230, 56),
  clientOfogh: file("/clients/ofogh.webp", 509, 128),
  clientSafir: file("/clients/safir.webp", 192, 192),
  clientIranianCarpet: file("/clients/iranian-carpet-trading.webp", 486, 128),
  clientAriaCarpet: file("/clients/aria-carpet.webp", 162, 192),
  clientSecromed: file("/clients/secromed.webp", 251, 192),
  clientElimart: file("/clients/elimart.webp", 199, 192),
  clientRahil: file("/clients/rahil-mostafaee.webp", 129, 192),
};

const BUILT_IN = {
  agent,
  aiVideo,
  approach,
  automation,
  clinic,
  construction,
  content,
  founder,
  hero,
  oman,
  products,
  web,
  whatsapp,
  // share images: the site default (app/opengraph-image.jpg) and the portfolio's own
  ogDefault: file("/opengraph-image.jpg", 1200, 630),
  ogPortfolio: file("/og/portfolio.jpg", 1200, 630),
  ...CLIENT_LOGOS,
  ...PROJECT_IMAGES,
};

/** The images as built into the site, before any replacement from the admin panel. */
export const DEFAULT_IMG = BUILT_IN;

// A replacement uploaded in the admin panel (admin.omanai.tech → صفحه‌های سایت → عکس‌های سایت) takes the place of
// the built-in file everywhere it is used; it has no blur placeholder, so it is passed as a plain src with its size.

// Getters, so a replacement saved in the panel shows without a redeploy (see lib/content/overrides.ts).
export const IMG = Object.defineProperties(
  {},
  Object.fromEntries(
    Object.entries(BUILT_IN).map(([k, v]) => [
      k,
      {
        enumerable: true,
        get: () => {
          const o = imageOverrides()[k];
          return o ? { ...o, blurDataURL: NAVY } : v;
        },
      },
    ]),
  ),
) as unknown as typeof BUILT_IN;

/**
 * An image of a stored list (projects, client logos): a key visual above (keeps its blur and any panel
 * replacement), or the URL of an upload in the site-images bucket with its size.
 */
export function listImage(value: string, width = 1200, height = 675) {
  const key = value as keyof typeof BUILT_IN;
  if (Object.hasOwn(BUILT_IN, key)) return IMG[key];
  return { src: value, width, height, blurDataURL: NAVY };
}
