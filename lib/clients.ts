import { listOverride } from "@/lib/content/overrides";
import { listImage } from "@/lib/images";

/**
 * Real clients only (signed or delivered), in display order: the database's list (site_content '_clients',
 * edited at admin.omanai.tech → صفحه‌های سایت → مشتری‌ها), seeded from this one. `logo` is a key visual of
 * lib/images.ts or the URL of an upload in site-images (with its size).
 */
export type StoredClient = {
  name: string;
  logo: string;
  width?: number;
  height?: number;
  /** hand-tuned visual weight: the formula only knows the shape, not how bold the mark is */
  scale?: number;
  /** marks with no readable name get it written under them */
  caption?: boolean;
  /** a very light mark: drawn darker until hovered */
  light?: boolean;
};

export const DEFAULT_CLIENTS: StoredClient[] = [
  { name: "Rovellux Properties", logo: "clientRovellux", scale: 1.1 },
  { name: "Darna", logo: "clientDarna", scale: 0.8 },
  { name: "Orvello", logo: "clientOrvello", scale: 0.8, caption: true },
  { name: "Sunrise Global", logo: "clientSunriseGlobal" },
  { name: "Ofogh", logo: "clientOfogh" },
  { name: "Safir Al-Salam", logo: "clientSafir", scale: 0.8, caption: true },
  { name: "Iranian Carpet Trading", logo: "clientIranianCarpet", scale: 1.2 },
  { name: "Aria Carpet", logo: "clientAriaCarpet" },
  { name: "Secromed", logo: "clientSecromed" },
  { name: "Hills Eli Mart", logo: "clientElimart" },
  { name: "Rahil Mostafaee", logo: "clientRahil", light: true },
];

export const clients = () =>
  (listOverride<StoredClient>("_clients") ?? DEFAULT_CLIENTS)
    .filter((c) => c.name && c.logo)
    .map((c) => ({ ...c, img: listImage(c.logo, c.width, c.height) }));
