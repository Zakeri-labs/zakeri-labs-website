import { withOverrides } from "@/lib/content/overrides";

/**
 * Labels of the website portfolio (/work and the homepage cards): sector names and card texts. The projects
 * themselves (name, link, sector, screenshot, order) are the list in lib/projects.ts.
 * `{name}` in a label is the project's name.
 */
export const PROJECTS_COPY = withOverrides("projects", {
  en: {
    industries: {
      "real-estate": "Real Estate",
      healthcare: "Healthcare",
      legal: "Legal Services",
      beauty: "Beauty",
      agency: "Marketing Agency",
    },
    service: "Web Design",
    imageAlt: "{name} website designed by IDRAK",
    siteAlt: "{name} website",
  },
  ar: {
    industries: {
      "real-estate": "العقارات",
      healthcare: "الرعاية الصحية",
      legal: "الخدمات القانونية",
      beauty: "التجميل",
      agency: "وكالة تسويق",
    },
    service: "تصميم مواقع",
    imageAlt: "موقع {name} من تصميم إدراك",
    siteAlt: "موقع {name}",
  },
});
