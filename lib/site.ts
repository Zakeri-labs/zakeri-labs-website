import { setTokenResolver } from "@/lib/content/overrides";
import { SITE_COPY } from "@/lib/content/site-info";
import type { Lang } from "@/lib/locales";

/**
 * Company facts. The texts are editable in the admin panel (lib/content/site-info.ts, page «site» in the CRM
 * Supabase); the getters below always return the current value. Only the URL and the map pin stay in code.
 */
const en = () => SITE_COPY.en;
const ar = () => SITE_COPY.ar;

/** The office pin as written (strings keep their digits); a broken value falls back to the office. */
const pin = () => {
  const { lat, lng } = en().office;
  const ok = (v: string, max: number) =>
    /^-?\d{1,3}(\.\d{1,8})?$/.test(v) && Math.abs(Number(v)) <= max;
  return ok(lat, 90) && ok(lng, 180) ? { lat, lng } : { lat: "23.614832", lng: "58.204288" };
};

export const SITE = {
  /** Brand used in titles, header, footer and structured data. */
  get name() {
    return en().name;
  },
  get shortName() {
    return en().shortName;
  },
  /** The registered company, exactly as on the Commercial Registration (Meta Business verification). */
  get legalName() {
    return en().legalName;
  },
  get crNumber() {
    return en().crNumber;
  },
  get legalCity() {
    return en().legalCity;
  },
  /** Registered address on the CR. Legal pages only: the footer and JSON-LD carry the office (one NAP for Google). */
  get registeredAddress() {
    return { en: en().registeredAddress, ar: ar().registeredAddress };
  },
  /** The office visitors come to (also the CRM AI seller's OFFICE_ADDRESS and the Idrak contracts). */
  office: {
    /** The English line is built from street/locality/region (what the JSON-LD uses), so it cannot drift. */
    get address() {
      const o = en().office;
      return {
        en: `${o.street}, ${o.locality}, ${o.region}, ${o.country}`,
        ar: ar().office.address,
      };
    },
    get area() {
      return { en: en().office.area, ar: ar().office.area };
    },
    get street() {
      return en().office.street;
    },
    get locality() {
      return en().office.locality;
    },
    get region() {
      return en().office.region;
    },
    country: "OM",
    /** map pin, editable in «site» (office.lat / office.lng) */
    get lat() {
      return Number(pin().lat);
    },
    get lng() {
      return Number(pin().lng);
    },
    /** both map links follow the pin */
    get mapUrl() {
      const p = pin();
      return `https://maps.google.com/?q=${p.lat},${p.lng}`;
    },
    get hours() {
      return { en: en().office.hours, ar: ar().office.hours };
    },
    get openDays() {
      return en().office.openDays;
    },
    get opens() {
      return en().office.opens;
    },
    get closes() {
      return en().office.closes;
    },
    get directionsUrl() {
      const p = pin();
      return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
    },
  },
  get founder() {
    return en().founder;
  },
  url: "https://omanai.tech",
  get phone() {
    return en().phone;
  },
  /** Digits only, for wa.me and tel: links. */
  get phoneRaw() {
    return en().phone.replace(/\D/g, "");
  },
  get email() {
    return en().email;
  },
  /**
   * Official profiles (Google Business Profile, LinkedIn, Instagram, YouTube…). They feed
   * Organization `sameAs`. Add each URL here as soon as the profile exists.
   */
  sameAs: [] as string[],
};

export function whatsappUrl(lang: Lang): string {
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(SITE_COPY[lang].whatsappGreeting)}`;
}

/** {{token}} → company fact, for page copy that mentions them (lib/content/overrides.ts). */
const TOKENS: Record<string, (lang: Lang) => string> = {
  name: () => SITE.name,
  legalName: () => SITE.legalName,
  crNumber: () => SITE.crNumber,
  legalCity: () => SITE.legalCity,
  founder: () => SITE.founder,
  phone: () => SITE.phone,
  /** the phone with no-break spaces, for Arabic text */
  phoneNbsp: () => SITE.phone.replace(/ /g, "\u00a0"),
  email: () => SITE.email,
  officeAddress: (l) => SITE.office.address[l],
  registeredAddress: (l) => SITE.registeredAddress[l],
  officeArea: (l) => SITE.office.area[l],
  hours: (l) => SITE.office.hours[l],
};
setTokenResolver((name, lang) => (Object.hasOwn(TOKENS, name) ? TOKENS[name](lang) : undefined));
