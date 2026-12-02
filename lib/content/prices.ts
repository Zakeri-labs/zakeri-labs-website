import { withOverrides } from "@/lib/content/overrides";

/**
 * /prices: the one-page price list sellers share with clients (Hajisha, 30 Nov 2026: social media starting
 * price, Meta ads, filming, page management). The content packages come from the portfolio copy, so they are
 * edited in one place; the prices here are Zakeri's «Our Services Menu» (26 Nov 2026). An empty `price` shows
 * `unit` alone (a service quoted per job). `?ref=<seller>` on the link adds `via` to every WhatsApp message.
 */
const en = {
  hero: {
    eyebrow: "Price list",
    title: "Clear prices for your business on social media.",
    from: "Content packages from 50 OMR a month",
    intro: "All prices are in Omani Rial (OMR), and the first consultation is free.",
    primary: "Ask on WhatsApp",
    secondary: "See our work",
    whatsappText: "Hi IDRAK, I saw your price list and I'd like advice on the right package.",
  },
  jump: [
    { href: "#packages", label: "Content packages" },
    { href: "#ads", label: "Meta ads" },
    { href: "#management", label: "Page management" },
    { href: "#filming", label: "Filming" },
  ],
  currency: "OMR",
  ask: "Ask",
  packagesNote:
    "We make the videos from your own photos and clips, and you post them. Want us to post and reply for you? Add page management below.",
  via: " (shared by {name})",
  itemWhatsappText: 'Hi IDRAK, I\'m interested in "{name}" from your price list.',
  groups: [
    {
      id: "ads",
      eyebrow: "Meta ads",
      title: "Ads on Instagram and Facebook.",
      intro:
        "We plan, launch and keep improving your campaigns so the right people near you see your offer.",
      items: [
        { name: "Meta ads management (Instagram and Facebook)", price: "50", unit: "a month" },
        { name: "Campaign setup and optimisation", price: "25", unit: "campaign" },
      ],
      note: "The ad budget you pay to Meta is separate from our fee.",
    },
    {
      id: "management",
      eyebrow: "Page management",
      title: "We run your page for you.",
      intro: "Regular posting on your page, with add-ons for replies and planning.",
      items: [
        { name: "Instagram page management", price: "30", unit: "a month" },
        {
          name: "Multi-platform management (Instagram, TikTok, YouTube)",
          price: "50",
          unit: "a month",
        },
        { name: "Comments and DM handling", price: "30", unit: "a month" },
        { name: "Content plan and posting schedule", price: "15", unit: "a month" },
      ],
      note: "",
    },
    {
      id: "filming",
      eyebrow: "Filming",
      title: "Filming at your location.",
      intro:
        "With our content packages, we edit the videos and photos you send us. Want us to film at your shop, restaurant or office? We bring a camera team.",
      items: [
        { name: "On-site filming, added to your package", price: "30", unit: "4–5 hour shoot" },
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
    title: "أسعار واضحة لمشروعك على السوشيال ميديا.",
    from: "باقات المحتوى تبدأ من 50 ريال عماني شهرياً",
    intro: "كل الأسعار بالريال العماني، والاستشارة الأولى مجانية.",
    primary: "اسألنا على واتساب",
    secondary: "شاهد أعمالنا",
    whatsappText: "مرحباً إدراك، شفت قائمة الأسعار وأبغى نصيحتكم في الباقة المناسبة.",
  },
  jump: [
    { href: "#packages", label: "باقات المحتوى" },
    { href: "#ads", label: "إعلانات ميتا" },
    { href: "#management", label: "إدارة الصفحات" },
    { href: "#filming", label: "التصوير" },
  ],
  currency: "ريال عماني",
  ask: "اسأل",
  packagesNote:
    "نصنع الفيديوهات من صورك ومقاطعك، وأنت تنشرها. تبغانا ننشر ونرد عنك؟ أضف إدارة الصفحة من القائمة بالأسفل.",
  via: " (عن طريق {name})",
  itemWhatsappText: "مرحباً إدراك، مهتم بخدمة «{name}» من قائمة الأسعار.",
  groups: [
    {
      id: "ads",
      eyebrow: "إعلانات ميتا",
      title: "إعلانات على انستقرام وفيسبوك.",
      intro: "نخطط حملاتك ونطلقها ونحسّنها باستمرار، ليصل عرضك إلى العملاء المناسبين في منطقتك.",
      items: [
        { name: "إدارة إعلانات ميتا (انستقرام وفيسبوك)", price: "50", unit: "شهرياً" },
        { name: "إعداد الحملة وتحسينها", price: "25", unit: "لكل حملة" },
      ],
      note: "ميزانية الإعلان التي تُدفع لميتا منفصلة عن رسوم خدمتنا.",
    },
    {
      id: "management",
      eyebrow: "إدارة الصفحات",
      title: "نتولّى إدارة صفحتك عنك.",
      intro: "النشر المنتظم على صفحتك، مع خدمات إضافية للردود والتخطيط.",
      items: [
        { name: "إدارة صفحة انستقرام", price: "30", unit: "شهرياً" },
        { name: "إدارة عدة منصات (انستقرام، تيك توك، يوتيوب)", price: "50", unit: "شهرياً" },
        { name: "الرد على التعليقات والرسائل", price: "30", unit: "شهرياً" },
        { name: "خطة المحتوى وجدول النشر", price: "15", unit: "شهرياً" },
      ],
      note: "",
    },
    {
      id: "filming",
      eyebrow: "التصوير",
      title: "تصوير في موقعك.",
      intro:
        "باقات المحتوى تشمل مونتاج الفيديوهات وتعديل الصور التي ترسلها لنا. وإذا تبغى نصوّر في محلك أو مطعمك أو مكتبك، نرسل لك فريق تصوير.",
      items: [
        { name: "تصوير ميداني في موقعك، إضافة على الباقة", price: "30", unit: "جلسة 4–5 ساعات" },
        { name: "تصوير بالدرون", price: "", unit: "عند الطلب" },
      ],
      note: "",
    },
  ],
  cta: {
    title: "محتار أي باقة تناسب مشروعك؟",
    text: "كلّمنا على واتساب عن مشروعك، ونقترح عليك باقة للبداية ونكبر معك خطوة بخطوة.",
    button: "راسلنا على واتساب",
    portfolio: "شاهد أعمالنا",
  },
};

export const PRICES = withOverrides("prices", { en, ar });
