import { withOverrides } from "@/lib/content/overrides";

/**
 * Company facts shown across the site, the footer and the JSON-LD: editable in the admin panel (page «site»).
 * Facts that are the same in both languages (phone, email, names, numbers) live under `en`.
 * Meta Business verification matches the site against the legal name and CR number: change them only to
 * what is on the Commercial Registration.
 */
export const SITE_COPY = withOverrides("site", {
  en: {
    name: "IDRAK AI Solutions",
    shortName: "IDRAK",
    legalName: "Idrak AI Solutions SPC",
    crNumber: "1662469",
    legalCity: "Muscat, Oman",
    founder: "Mohammadreza Zakeri",
    founderTitle: "Founder & CEO",
    phone: "+968 7171 3238",
    email: "zakeri@omanai.tech",
    registeredAddress: "Murtafaat Al Matar, Al Seeb, Muscat, P.O. Box 85, P.C. 121",
    office: {
      street: "Office 12, First Floor, Building 620A, Mazoon Street, Al Khoudh",
      locality: "Al Seeb",
      region: "Muscat",
      country: "Sultanate of Oman",
      area: "Al Khoudh, Al Seeb, Muscat",
      hours: "Sunday to Thursday, 8:00 am to 5:00 pm",
      openDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "17:00",
      mapUrl: "https://maps.google.com/?q=23.614832,58.204288",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=23.614832,58.204288",
      lat: "23.614832",
      lng: "58.204288",
    },
    whatsappGreeting: "Hi IDRAK, I'd like to discuss a business challenge with you.",
    whatsappHello: "Hi IDRAK",
    shareImageAlt: "IDRAK AI Solutions — Beyond the AI hype. Real results for real business.",
    jsonLd: {
      alternateNames: ["IDRAK", "إدراك للحلول الذكية"],
      catalog: "IDRAK services and products",
      foundingLocation: "Muscat, Oman",
      crLabel: "Commercial Registration (Oman)",
      city: "Muscat",
      country: "Oman",
      region: "GCC",
      languages: ["English", "Arabic"],
    },
    /** llms.txt summary; {name} {legalName} {crNumber} {founder} {url} are filled in */
    llmsIntro:
      "{name} ({legalName}, CR {crNumber}) is an Oman company based in Al Khoudh, Al Seeb, Muscat, that builds custom software, AI business automation, WhatsApp AI agents, AI video, content, websites and SEO/GEO for businesses in Oman and the GCC. Founder: {founder}. Every page is available in English and in Arabic under {url}/ar.",
  },
  ar: {
    registeredAddress: "مرتفعات المطار، السيب، مسقط، ص.ب 85، الرمز البريدي 121",
    office: {
      address: "مكتب 12، الطابق الأول، مبنى 620A، شارع المزون، الخوض، السيب، مسقط، سلطنة عُمان",
      area: "الخوض، السيب، مسقط",
      hours: "من الأحد إلى الخميس، 8:00 ص – 5:00 م",
    },
    whatsappGreeting: "مرحباً إدراك، أودّ مناقشة تحدٍّ في عملي معكم.",
    whatsappHello: "مرحباً إدراك",
    jsonLd: { catalog: "خدمات ومنتجات إدراك" },
  },
});
