/**
 * /services/lead-generation (Zakeri, 23 Dec 2026): one Lead Generation service, for now with a single
 * Medical Lead Generation section. Packages are the ones he sent the same day; no conversion or
 * booking numbers are promised. Written to answer AI-search questions directly (GEO).
 */
import type { DetailEntry } from "./types";

/** Patient inquiry packages: inquiries → price in OMR. Also feeds the page's structured data. */
export const PATIENT_PACKAGES = [
  { patients: 50, omr: 50 },
  { patients: 125, omr: 100 },
  { patients: 320, omr: 200 },
  { patients: 500, omr: 300 },
  { patients: 1000, omr: 500 },
];

export const LEAD_GEN: DetailEntry = {
  kind: "services",
  slug: "lead-generation",
  image: "clinic",
  interest: "content",
  related: {
    services: ["meta-ads", "whatsapp-ai-automation", "content-social-media", "seo-geo"],
    industries: ["healthcare"],
    products: ["clinic-crm-whatsapp-assistant"],
    work: [],
  },
  en: {
    seo: {
      title: "Medical Lead Generation for Clinics in Oman | IDRAK",
      description:
        "Medical lead generation in Oman: we run Facebook and Instagram ads for your clinic and interested patients message you on WhatsApp. Packages from 50 OMR.",
    },
    name: "Lead Generation",
    summary:
      "Medical Lead Generation: interested patients for your clinic, sent to your WhatsApp. Packages from 50 OMR.",
    hero: {
      eyebrow: "Medical lead generation · Oman",
      title: "Medical Lead Generation for Clinics in Oman.",
      intro:
        "We run targeted Facebook and Instagram ads for your clinic, and people who are interested message you on WhatsApp. You buy a set number of patient inquiries, from 50 OMR.",
      support: "Free consultation, and a campaign planned for your clinic.",
    },
    problem: {
      eyebrow: "The usual gaps",
      title: "When the Clinic Is Ready but the Phone Is Quiet.",
      points: [
        "Boosted posts bring likes, not people who want an appointment.",
        "You pay for ads without knowing what one patient inquiry costs you.",
        "Marketing depends on whoever has time that week, so inquiries rise and fall.",
        "New patients mostly come from word of mouth, which you cannot plan.",
      ],
    },
    offer: {
      eyebrow: "What our lead generation is",
      title: "Patient Inquiries, Delivered to Your WhatsApp.",
      intro:
        "Lead generation means finding people who are interested in your service and bringing them into a conversation with you. For clinics, a lead is a patient inquiry: a person who contacts your WhatsApp from our ads.",
      items: [
        {
          title: "Targeted ads",
          text: "Meta ads on Facebook and Instagram, aimed at people around your clinic in Oman.",
        },
        {
          title: "Ad content",
          text: "Images, videos and copy about your clinic's services.",
        },
        {
          title: "Straight to WhatsApp",
          text: "Interested people message your clinic directly, so your team can answer and book.",
        },
        {
          title: "A clear price per inquiry",
          text: "You choose a package, so you know the number of inquiries and the cost before we start.",
        },
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "Three Steps to Bring Patients to Your Clinic.",
      steps: [
        { title: "We run targeted ads", text: "We plan and launch the campaign for your clinic." },
        {
          title: "You receive interested patients",
          text: "Their questions and booking requests arrive on your WhatsApp.",
        },
        {
          title: "You turn inquiries into appointments",
          text: "Your team replies, books the visit and follows up.",
        },
      ],
    },
    outcomes: {
      eyebrow: "What changes",
      title: "What Your Clinic Gets.",
      items: [
        { title: "A known number", text: "A set number of patient inquiries per package." },
        {
          title: "A known fee",
          text: "Our fee is from 1.000 OMR down to 0.500 OMR per inquiry; ad budget is separate.",
        },
        { title: "One inbox", text: "Inquiries arrive where patients already talk: WhatsApp." },
        { title: "A tailored plan", text: "The campaign is planned around your clinic." },
      ],
    },
    faq: [
      {
        q: "What is medical lead generation?",
        a: "It is bringing people who are looking for a medical service into contact with a clinic. IDRAK does this with Facebook and Instagram ads that open a WhatsApp conversation with your clinic.",
      },
      {
        q: "How much does medical lead generation cost in Oman?",
        a: "IDRAK's patient packages are: 50 inquiries for 50 OMR, 125 for 100 OMR, 320 for 200 OMR, 500 for 300 OMR and 1,000 for 500 OMR. The ad budget paid to Meta is separate and not included.",
      },
      {
        q: "What counts as a patient inquiry?",
        a: "A person who contacts your clinic on WhatsApp after seeing our ad.",
      },
      {
        q: "Do you guarantee appointments?",
        a: "No. The package is a number of inquiries. Booking depends on how fast and how well the clinic replies, and on your services and prices.",
      },
      {
        q: "Can the first reply be automatic?",
        a: "Yes. Our WhatsApp AI automation and Clinic CRM can reply, take booking details and remind your team to follow up.",
      },
    ],
    cta: {
      title: "Want more patient inquiries?",
      text: "Tell us about your clinic. We will plan your campaign in a free consultation.",
      button: "Plan your campaign",
    },
  },
  ar: {
    seo: {
      title: "توليد العملاء المحتملين للعيادات في عُمان | إدراك",
      description:
        "استقطاب المرضى للعيادات في عُمان: ندير إعلانات فيسبوك وإنستغرام لعيادتك، ويراسلك المهتمون على واتساب. باقات تبدأ من 50 ر.ع.",
    },
    name: "توليد العملاء المحتملين",
    summary: "استقطاب المرضى للعيادات: مهتمون يراسلون عيادتك على واتساب، بباقات تبدأ من 50 ر.ع.",
    hero: {
      eyebrow: "استقطاب المرضى · عُمان",
      title: "توليد العملاء المحتملين للعيادات في عُمان.",
      intro:
        "ندير إعلانات موجّهة على فيسبوك وإنستغرام لعيادتك، فيراسلك المهتمون على واتساب. وتشتري عدداً محدداً من استفسارات المرضى، ابتداءً من 50 ر.ع.",
      support: "استشارة مجانية، وحملة مخطّطة حسب عيادتك.",
    },
    problem: {
      eyebrow: "الفجوات المعتادة",
      title: "حين تكون العيادة جاهزة والهاتف صامتاً.",
      points: [
        "المنشورات المروَّجة تجلب إعجابات، لا أشخاصاً يريدون موعداً.",
        "تدفع للإعلانات دون أن تعرف كم يكلّفك استفسار المريض الواحد.",
        "التسويق مرتبط بمن يجد وقتاً هذا الأسبوع، فترتفع الاستفسارات وتنخفض.",
        "يأتي المرضى الجدد غالباً بالتوصية، وهي لا يمكن التخطيط لها.",
      ],
    },
    offer: {
      eyebrow: "ما هي خدمتنا",
      title: "استفسارات المرضى تصل إلى واتساب عيادتك.",
      intro:
        "توليد العملاء المحتملين يعني الوصول إلى المهتمين بخدمتك وبدء محادثة بينهم وبينك. وفي العيادات، العميل المحتمل هو استفسار مريض: شخص يراسلك على واتساب من إعلاننا.",
      items: [
        {
          title: "إعلانات موجّهة",
          text: "إعلانات ميتا على فيسبوك وإنستغرام، تستهدف من هم حول عيادتك في عُمان.",
        },
        {
          title: "محتوى الإعلان",
          text: "صور وفيديوهات ونصوص عن خدمات عيادتك.",
        },
        {
          title: "مباشرة إلى واتساب",
          text: "يراسل المهتمون عيادتك مباشرة، ليرد فريقك ويحجز لهم.",
        },
        {
          title: "سعر واضح لكل استفسار",
          text: "تختار الباقة، فتعرف عدد الاستفسارات والتكلفة قبل أن نبدأ.",
        },
      ],
    },
    process: {
      eyebrow: "كيف تعمل",
      title: "ثلاث خطوات لاستقطاب المرضى إلى عيادتك.",
      steps: [
        { title: "ندير إعلانات موجّهة", text: "نخطّط الحملة لعيادتك ونطلقها." },
        {
          title: "يصلك المهتمون",
          text: "تصل أسئلتهم وطلبات الحجز إلى واتساب العيادة.",
        },
        {
          title: "تحوّل الاستفسار إلى موعد",
          text: "يرد فريقك ويحجز الزيارة ويتابع.",
        },
      ],
    },
    outcomes: {
      eyebrow: "ما الذي يتغيّر",
      title: "ما تحصل عليه عيادتك.",
      items: [
        { title: "عدد معروف", text: "عدد محدد من استفسارات المرضى في كل باقة." },
        {
          title: "أتعاب معروفة",
          text: "أتعابنا من 1.000 إلى 0.500 ر.ع لكل استفسار، وميزانية الإعلان منفصلة.",
        },
        { title: "صندوق واحد", text: "تصل الاستفسارات حيث يتحدث المرضى أصلاً: واتساب." },
        { title: "خطة مخصّصة", text: "تُخطَّط الحملة حسب عيادتك." },
      ],
    },
    faq: [
      {
        q: "ما هو توليد العملاء المحتملين للعيادات؟",
        a: "هو إيصال من يبحث عن خدمة طبية إلى التواصل مع العيادة. تقوم إدراك بذلك عبر إعلانات فيسبوك وإنستغرام التي تفتح محادثة واتساب مع عيادتك.",
      },
      {
        q: "كم تكلفة استقطاب المرضى في عُمان؟",
        a: "باقات إدراك: 50 استفساراً بـ 50 ر.ع، و125 بـ 100 ر.ع، و320 بـ 200 ر.ع، و500 بـ 300 ر.ع، و1000 بـ 500 ر.ع. ميزانية الإعلان المدفوعة لميتا منفصلة وغير مشمولة.",
      },
      {
        q: "ما الذي يُحتسب استفسار مريض؟",
        a: "شخص يراسل عيادتك على واتساب بعد رؤية إعلاننا.",
      },
      {
        q: "هل تضمنون المواعيد؟",
        a: "لا. الباقة عدد من الاستفسارات. أما الحجز فيعتمد على سرعة رد العيادة وجودته، وعلى خدماتك وأسعارك.",
      },
      {
        q: "هل يمكن أن يكون الرد الأول تلقائياً؟",
        a: "نعم. تستطيع أتمتة واتساب بالذكاء الاصطناعي ونظام إدارة العيادة لدينا الرد وأخذ بيانات الحجز وتذكير فريقك بالمتابعة.",
      },
    ],
    cta: {
      title: "تريد استفسارات مرضى أكثر؟",
      text: "أخبرنا عن عيادتك، ونخطّط حملتك في استشارة مجانية.",
      button: "خطّط حملتك",
    },
  },
};
