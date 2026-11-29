import { withOverrides } from "@/lib/content/overrides";

/** The 404 and error pages (one bilingual page each, so everything is under `en`). */
export const ERRORS = withOverrides("errors", {
  en: {
    notFound: {
      metaTitle: "Page not found | IDRAK AI Solutions",
      title: "Page not found · الصفحة غير موجودة",
      text: "The page you’re looking for doesn’t exist or has been moved.",
      home: "Go home",
      homeAr: "الرئيسية",
    },
    error: {
      title: "This page didn't load",
      text: "Something went wrong on our end. You can try refreshing or head back home.",
      retry: "Try again",
      home: "Go home",
    },
  },
  ar: {},
});
