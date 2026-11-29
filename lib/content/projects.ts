import { withOverrides } from "@/lib/content/overrides";

/**
 * Texts of the website portfolio (/work and the homepage cards): project names and URLs (the same in both
 * languages, so under `en`), sector names and card labels. Order, sector and screenshot keys: lib/projects.ts.
 * `{name}` in a label is the project's name.
 */
export const PROJECTS_COPY = withOverrides("projects", {
  en: {
    items: [
      { name: "Rahil Mostafaee", url: "https://www.rahilmostafaei.com/" },
      { name: "Anfal Saleh", url: "https://anfal-saleh.zakeri.dev/" },
      { name: "Farhad Lotfi", url: "https://farhad-lotfi.zakeri.dev/" },
      { name: "Siyavush Hashemi", url: "https://siyavush-hashemi.zakeri.dev/" },
      { name: "Soha", url: "https://soha.zakeri.dev/" },
      { name: "Dr. Arefeh Lotfi", url: "https://dr-arefeh-lotfi.zakeri.dev/" },
      { name: "Iman Attabaei", url: "https://iman-attabaei.zakeri.dev/" },
      { name: "Mahmud Haghzade", url: "https://mahmud-haghzade.zakeri.dev/" },
      { name: "Kaveh Bahman", url: "https://kaveh-bahman.zakeri.dev/" },
      { name: "Tabasom", url: "https://tabasom.zakeri.dev/" },
      { name: "Negar Derakhshan", url: "https://negar-derakhshan.zakeri.dev/" },
      { name: "Dr. Katayoon Homayoon", url: "https://dr-katayoon-homayoon.zakeri.dev/" },
      { name: "Gellari Real Estate", url: "https://gellari-realstate.zakeri.dev/" },
      { name: "Dr. Zahra Salehi", url: "https://dr-zahra-salehi.zakeri.dev/" },
      { name: "Maryam Albluchi", url: "https://maryam-albluchi.zakeri.dev/bal" },
      { name: "Amirzafel Real Estate", url: "https://amirzafel-realestate.zakeri.dev/" },
      { name: "Sadaf Rezai", url: "https://sadaf-rezai.zakeri.dev/" },
      { name: "Dr. Amineh Razavian", url: "https://dr-amineh-razavian.zakeri.dev/" },
      { name: "Jasem Real Estate", url: "https://jasem-realestate.zakeri.dev/" },
      { name: "Mohammad Amiri", url: "https://mohammad-amiri.zakeri.dev/" },
    ],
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
