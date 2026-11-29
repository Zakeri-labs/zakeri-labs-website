import type { StaticImageData } from "next/image";

import { listOverride } from "@/lib/content/overrides";
import { PROJECTS_COPY } from "@/lib/content/projects";
import { listImage } from "@/lib/images";

export type Industry = "real-estate" | "healthcare" | "legal" | "beauty" | "agency";
/** Filter groups on /work — kept to the sectors we actually have. */
export type IndustryGroup = "real-estate" | "healthcare" | "professional" | "other";
export const INDUSTRIES: Industry[] = ["real-estate", "healthcare", "legal", "beauty", "agency"];

/**
 * One delivered website as stored: `image` is a key visual of lib/images.ts (workCase17) or the URL of an
 * upload in the site-images bucket (with its size). `featured` is its place among the projects shown first.
 */
export type StoredProject = {
  name: string;
  url: string;
  industry: Industry;
  image: string;
  width?: number;
  height?: number;
  featured?: number | null;
};

export type Project = { image: StaticImageData; url: string; industry: Industry; name: string };

/**
 * Every delivered project, in display order: the database's list (site_content '_projects', edited at
 * admin.omanai.tech → صفحه‌های سایت → پروژه‌ها), seeded from this one.
 */
export const DEFAULT_PROJECTS: StoredProject[] = [
  {
    name: "Rahil Mostafaee",
    url: "https://www.rahilmostafaei.com/",
    industry: "legal",
    image: "workCase17",
    featured: 3,
  },
  {
    name: "Anfal Saleh",
    url: "https://anfal-saleh.zakeri.dev/",
    industry: "real-estate",
    image: "workCase2",
    featured: 1,
  },
  {
    name: "Farhad Lotfi",
    url: "https://farhad-lotfi.zakeri.dev/",
    industry: "real-estate",
    image: "workCase3",
  },
  {
    name: "Siyavush Hashemi",
    url: "https://siyavush-hashemi.zakeri.dev/",
    industry: "real-estate",
    image: "workCase4",
  },
  { name: "Soha", url: "https://soha.zakeri.dev/", industry: "real-estate", image: "workCase5" },
  {
    name: "Dr. Arefeh Lotfi",
    url: "https://dr-arefeh-lotfi.zakeri.dev/",
    industry: "healthcare",
    image: "workCase6",
    featured: 2,
  },
  {
    name: "Iman Attabaei",
    url: "https://iman-attabaei.zakeri.dev/",
    industry: "real-estate",
    image: "workCase7",
  },
  {
    name: "Mahmud Haghzade",
    url: "https://mahmud-haghzade.zakeri.dev/",
    industry: "real-estate",
    image: "workCase10",
  },
  {
    name: "Kaveh Bahman",
    url: "https://kaveh-bahman.zakeri.dev/",
    industry: "real-estate",
    image: "workCase8",
  },
  {
    name: "Tabasom",
    url: "https://tabasom.zakeri.dev/",
    industry: "beauty",
    image: "workCase9",
    featured: 4,
  },
  {
    name: "Negar Derakhshan",
    url: "https://negar-derakhshan.zakeri.dev/",
    industry: "real-estate",
    image: "workCase12",
  },
  {
    name: "Dr. Katayoon Homayoon",
    url: "https://dr-katayoon-homayoon.zakeri.dev/",
    industry: "healthcare",
    image: "workCase13",
    featured: 6,
  },
  {
    name: "Gellari Real Estate",
    url: "https://gellari-realstate.zakeri.dev/",
    industry: "real-estate",
    image: "workCase14",
  },
  {
    name: "Dr. Zahra Salehi",
    url: "https://dr-zahra-salehi.zakeri.dev/",
    industry: "healthcare",
    image: "workCase15",
  },
  {
    name: "Maryam Albluchi",
    url: "https://maryam-albluchi.zakeri.dev/bal",
    industry: "real-estate",
    image: "workCase16",
  },
  {
    name: "Amirzafel Real Estate",
    url: "https://amirzafel-realestate.zakeri.dev/",
    industry: "real-estate",
    image: "workCase18",
  },
  {
    name: "Sadaf Rezai",
    url: "https://sadaf-rezai.zakeri.dev/",
    industry: "agency",
    image: "workCase19",
    featured: 5,
  },
  {
    name: "Dr. Amineh Razavian",
    url: "https://dr-amineh-razavian.zakeri.dev/",
    industry: "healthcare",
    image: "workCase21",
  },
  {
    name: "Jasem Real Estate",
    url: "https://jasem-realestate.zakeri.dev/",
    industry: "real-estate",
    image: "workCase22",
  },
  {
    name: "Mohammad Amiri",
    url: "https://mohammad-amiri.zakeri.dev/",
    industry: "real-estate",
    image: "workCase11",
  },
];

const stored = () => {
  const list = listOverride<StoredProject>("_projects") ?? DEFAULT_PROJECTS;
  return list.filter((p) => p.name && p.url && INDUSTRIES.includes(p.industry));
};

const toProject = (p: StoredProject): Project => ({
  name: p.name,
  url: p.url,
  industry: p.industry,
  image: listImage(p.image, p.width, p.height) as StaticImageData,
});

/** All projects, in order (homepage strip, JSON-LD). */
export const projects = () => stored().map(toProject);

/**
 * Shown first on /work and (all six) on the homepage, in their `featured` order. Chosen for sector
 * variety so the portfolio does not read as "a real-estate web shop".
 */
export const featuredProjects = () =>
  stored()
    .filter((p) => p.featured)
    .sort((a, b) => a.featured! - b.featured!)
    .map(toProject);
export const moreProjects = () =>
  stored()
    .filter((p) => !p.featured)
    .map(toProject);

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
