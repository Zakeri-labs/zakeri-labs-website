import { withOverrides } from "@/lib/content/overrides";

/**
 * /prices: the one-page price list sellers share with clients (Hajisha, 30 Nov 2026: social media starting
 * price, Meta ads, filming, page management). The content packages come from the portfolio copy, so they are
 * edited in one place; the prices here are Zakeri's «Our Services Menu» (26 Nov 2026). An empty `price` shows
 * `unit` alone (a service quoted per job).
 */
const en = {
  hero: {
    eyebrow: "Price list",
    title: "Clear monthly prices for your business on social media.",
    intro:
      "Content packages, Meta ads, page management and filming on one page. All prices are in Omani Rial (OMR), and the first consultation is free.",
    primary: "Ask on WhatsApp",
    secondary: "See our work",
    whatsappText: "Hi IDRAK, I saw your price list and I'd like advice on the right package.",
  },
  currency: "OMR",
  ask: "Ask on WhatsApp",
  itemWhatsappText: "Hi IDRAK, I'm interested in {name} from your price list.",
  groups: [
    {
      id: "ads",
      eyebrow: "Meta ads",
      title: "Ads on Instagram and Facebook.",
      intro: "We plan, run and improve your campaigns so the right people near you see your offer.",
      items: [
        { name: "Meta ads management (Instagram and Facebook)", price: "50", unit: "a month" },
        { name: "Campaign setup and optimisation", price: "25", unit: "per campaign" },
      ],
      note: "The ad budget you pay to Meta is separate from our fee.",
    },
    {
      id: "management",
      eyebrow: "Page management",
      title: "We look after your page for you.",
      intro: "Posting, replies and planning, so your page stays active every week.",
      items: [
        { name: "Instagram page management", price: "30", unit: "a month" },
        {
          name: "Multi-platform management (Instagram, TikTok, YouTube)",
          price: "50",
          unit: "a month",
        },
        { name: "Comments and DM handling", price: "30", unit: "a month" },
        { name: "Content calendar and planning", price: "15", unit: "a month" },
      ],
      note: "",
    },
    {
      id: "filming",
      eyebrow: "Filming",
      title: "Filming at your location.",
      intro:
        "Our content packages edit the videos and photos you send us. When you want us to film at your shop, restaurant or office, we bring a camera team.",
      items: [
        { name: "Filming at your location (camera team)", price: "", unit: "Quoted per shoot" },
        { name: "Drone filming", price: "", unit: "On request" },
      ],
      note: "",
    },
  ],
  cta: {
    title: "Not sure which one fits your business?",
    text: "Tell us about your business on WhatsApp. We will suggest a starting package and grow it with you.",
    button: "Message us on WhatsApp",
    portfolio: "See our work",
  },
};

const ar: typeof en = {
  hero: {
    eyebrow: "قائمة الأسعار",
    title: "أسعار شهرية واضحة لحضور عملك على السوشيال ميديا.",
    intro:
      "باقات المحتوى وإعلانات ميتا وإدارة الصفحات والتصوير في صفحة واحدة. كل الأسعار بالريال العُماني، والاستشارة الأولى مجانية.",
    primary: "اسألنا على واتساب",
    secondary: "شاهد أعمالنا",
    whatsappText: "مرحباً إدراك، شفت قائمة الأسعار وأبغى نصيحتكم في الباقة المناسبة.",
  },
  currency: "ريال عماني",
  ask: "اسألنا على واتساب",
  itemWhatsappText: "مرحباً إدراك، مهتم بخدمة {name} من قائمة الأسعار.",
  groups: [
    {
      id: "ads",
      eyebrow: "إعلانات ميتا",
      title: "إعلانات على انستقرام وفيسبوك.",
      intro: "نخطط حملاتك وندير تشغيلها ونحسّنها، ليصل عرضك إلى العملاء المناسبين في منطقتك.",
      items: [
        { name: "إدارة إعلانات ميتا (انستقرام وفيسبوك)", price: "50", unit: "شهرياً" },
        { name: "إعداد الحملة وتحسينها", price: "25", unit: "لكل حملة" },
      ],
      note: "ميزانية الإعلان التي تُدفع لميتا منفصلة عن رسوم خدمتنا.",
    },
    {
      id: "management",
      eyebrow: "إدارة الصفحات",
      title: "نهتم بصفحتك بدلاً عنك.",
      intro: "النشر والردود والتخطيط، لتبقى صفحتك نشطة كل أسبوع.",
      items: [
        { name: "إدارة صفحة انستقرام", price: "30", unit: "شهرياً" },
        { name: "إدارة عدة منصات (انستقرام، تيك توك، يوتيوب)", price: "50", unit: "شهرياً" },
        { name: "الرد على التعليقات والرسائل", price: "30", unit: "شهرياً" },
        { name: "تقويم المحتوى والتخطيط", price: "15", unit: "شهرياً" },
      ],
      note: "",
    },
    {
      id: "filming",
      eyebrow: "التصوير",
      title: "تصوير في موقعك.",
      intro:
        "باقات المحتوى تشمل مونتاج الفيديوهات والصور التي ترسلها لنا. وإذا أردت أن نصوّر في محلك أو مطعمك أو مكتبك، نرسل لك فريق تصوير.",
      items: [
        { name: "تصوير في موقعك (فريق تصوير)", price: "", unit: "السعر حسب التصوير" },
        { name: "تصوير بالدرون", price: "", unit: "عند الطلب" },
      ],
      note: "",
    },
  ],
  cta: {
    title: "محتار أي باقة تناسب عملك؟",
    text: "كلّمنا على واتساب عن عملك، ونقترح عليك باقة للبداية ونكبر معك خطوة بخطوة.",
    button: "راسلنا على واتساب",
    portfolio: "شاهد أعمالنا",
  },
};

export const PRICES = withOverrides("prices", { en, ar });
