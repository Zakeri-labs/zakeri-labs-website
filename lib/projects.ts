import type { StaticImageData } from "next/image";

import { PROJECTS_COPY } from "@/lib/content/projects";
import { IMG } from "@/lib/images";
import type { PROJECT_IMAGES } from "@/lib/project-images";

export type Industry = "real-estate" | "healthcare" | "legal" | "beauty" | "agency";
/** Filter groups on /work — kept to the sectors we actually have. */
export type IndustryGroup = "real-estate" | "healthcare" | "professional" | "other";

export type Project = {
  image: StaticImageData;
  url: string;
  industry: Industry;
  name: string;
};

/**
 * Every delivered project, in display order. All are web design work. Name and URL are edited in the admin
 * panel (page «projects», lib/content/projects.ts) and the screenshot as a key visual; sector and order stay here.
 */
const LIST: { image: keyof typeof PROJECT_IMAGES; industry: Industry }[] = [
  { image: "workCase17", industry: "legal" },
  { image: "workCase2", industry: "real-estate" },
  { image: "workCase3", industry: "real-estate" },
  { image: "workCase4", industry: "real-estate" },
  { image: "workCase5", industry: "real-estate" },
  { image: "workCase6", industry: "healthcare" },
  { image: "workCase7", industry: "real-estate" },
  { image: "workCase10", industry: "real-estate" },
  { image: "workCase8", industry: "real-estate" },
  { image: "workCase9", industry: "beauty" },
  { image: "workCase12", industry: "real-estate" },
  { image: "workCase13", industry: "healthcare" },
  { image: "workCase14", industry: "real-estate" },
  { image: "workCase15", industry: "healthcare" },
  { image: "workCase16", industry: "real-estate" },
  { image: "workCase18", industry: "real-estate" },
  { image: "workCase19", industry: "agency" },
  { image: "workCase21", industry: "healthcare" },
  { image: "workCase22", industry: "real-estate" },
  { image: "workCase11", industry: "real-estate" },
];

export const PROJECTS: Project[] = LIST.map((p, i) => ({
  industry: p.industry,
  get image() {
    return IMG[p.image] as StaticImageData;
  },
  get name() {
    return PROJECTS_COPY.en.items[i]?.name ?? "";
  },
  get url() {
    return PROJECTS_COPY.en.items[i]?.url ?? "";
  },
}));

/**
 * Shown first on /work and (all six) on the homepage. Chosen for
 * sector variety so the portfolio does not read as "a real-estate web shop".
 * Edit this list to change the selection.
 */
// by position in LIST (names are editable): Anfal Saleh, Dr. Arefeh Lotfi, Rahil Mostafaee, Tabasom, Sadaf Rezai, Dr. Katayoon Homayoon
const FEATURED_AT = [1, 5, 0, 9, 16, 11];

export const FEATURED = FEATURED_AT.map((i) => PROJECTS[i]);
export const MORE = PROJECTS.filter((_, i) => !FEATURED_AT.includes(i));

export const GROUP_OF: Record<Industry, IndustryGroup> = {
  "real-estate": "real-estate",
  healthcare: "healthcare",
  legal: "professional",
  agency: "professional",
  beauty: "other",
};

/** Sector names on the project cards, per language (editable in page «projects»). */
export const industryLabel = (industry: Industry, lang: "en" | "ar") =>
  PROJECTS_COPY[lang].industries[industry];
