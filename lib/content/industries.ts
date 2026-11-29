import { withOverrides } from "@/lib/content/overrides";

/** Copy of the /industries hub (the industry pages themselves: lib/content/detail/industries.ts). */
export const INDUSTRIES_HUB = withOverrides("industries", {
  en: {
    eyebrow: "Industries",
    title: "Software and AI Solutions for Your Industry in Oman.",
    intro:
      "Every sector loses time and sales in its own places. We build the systems, WhatsApp flows, automation and content that fix those exact gaps — for the industries we know best.",
    listTitle: "Industries We Serve",
    listIntro:
      "Choose your industry to see the specific problems we solve and the services behind each solution.",
    cta: "See solutions",
    finalTitle: "Your Industry Is Not Listed?",
    finalText:
      "We also work with manufacturing, car rental, hospitality and retail businesses. Tell us how your business runs and we will show you where software and AI can help first.",
  },
  ar: {
    eyebrow: "القطاعات",
    title: "حلول برمجية وذكاء اصطناعي لقطاعك في عُمان.",
    intro:
      "كل قطاع يخسر الوقت والمبيعات في مواضع خاصة به. نبني الأنظمة ومسارات واتساب والأتمتة والمحتوى التي تعالج هذه الفجوات بالتحديد، في القطاعات التي نعرفها جيداً.",
    listTitle: "القطاعات التي نخدمها",
    listIntro: "اختر قطاعك لترى المشكلات التي نحلّها والخدمات التي يقوم عليها كل حل.",
    cta: "اطّلع على الحلول",
    finalTitle: "قطاعك غير موجود في القائمة؟",
    finalText:
      "نعمل أيضاً مع شركات التصنيع وتأجير السيارات والضيافة والتجزئة. أخبرنا كيف يعمل نشاطك وسنوضح لك أين تفيد البرمجيات والذكاء الاصطناعي أولاً.",
  },
});
