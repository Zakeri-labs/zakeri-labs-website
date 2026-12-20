/**
 * /services/meta-ads: Meta (Instagram and Facebook) ads management. Zakeri asked for a landing per
 * solution on 29 Nov 2026 (Business Automation, WhatsApp AI, Meta Ads). Prices live on /prices only
 * (same rule as the other service pages); no results or numbers are promised.
 */
import type { DetailEntry } from "./types";

export const META_ADS: DetailEntry = {
  kind: "services",
  slug: "meta-ads",
  image: "content",
  interest: "content",
  related: {
    services: ["content-social-media", "ai-video-production", "whatsapp-ai-automation", "seo-geo"],
    industries: ["real-estate", "healthcare"],
    work: [],
  },
  en: {
    seo: {
      title: "Meta Ads Management in Oman: Instagram & Facebook | IDRAK",
      description:
        "Meta ads management in Oman: Instagram and Facebook campaigns planned, launched and improved every week, with Arabic and English creatives and WhatsApp leads.",
    },
    name: "Meta Ads",
    summary:
      "Instagram and Facebook campaigns that bring enquiries to your WhatsApp, planned and improved every week.",
    hero: {
      eyebrow: "Meta ads · Oman",
      title: "Meta Ads Management in Oman: Instagram and Facebook.",
      intro:
        "We plan, launch and keep improving your Instagram and Facebook campaigns, so people near you see your offer and message you on WhatsApp.",
      support: "Arabic and English creatives, tracked enquiries, and a clear monthly review.",
    },
    problem: {
      eyebrow: "The usual gaps",
      title: "When You Boost Posts and Nothing Comes Back.",
      points: [
        "Money goes on boosted posts with no clear audience, offer or goal.",
        "Ads get likes and views but few enquiries, and nobody knows why.",
        "The creative is the same for weeks, so results fall and the cost rises.",
        "Enquiries arrive on WhatsApp but are not tracked back to the ad that brought them.",
        "Nobody has time to check the campaign, so it runs unchanged for months.",
      ],
    },
    offer: {
      eyebrow: "What is included",
      title: "From First Campaign to Weekly Improvement.",
      items: [
        {
          title: "Campaign plan",
          text: "Goal, audience, location and offer chosen around what you sell and who can buy it.",
        },
        {
          title: "Campaign setup",
          text: "Ad account, pixel and tracking, audiences and placements set up correctly from day one.",
        },
        {
          title: "Creatives",
          text: "Videos, images and copy in Arabic and English, made with our content team and AI-assisted production.",
        },
        {
          title: "WhatsApp enquiries",
          text: "Click-to-WhatsApp campaigns, so interested people message you directly.",
        },
        {
          title: "Weekly optimisation",
          text: "We watch cost per enquiry, pause what does not work and scale what does.",
        },
        {
          title: "Monthly review",
          text: "A short report in plain words: what ran, what it brought and what we change next.",
        },
      ],
    },
    chips: {
      label: "Platforms and formats",
      items: [
        "Instagram",
        "Facebook",
        "Reels ads",
        "Stories ads",
        "Click-to-WhatsApp",
        "Lead forms",
      ],
    },
    process: {
      eyebrow: "How it runs",
      title: "How We Run Your Campaigns.",
      steps: [
        {
          title: "Understand the offer",
          text: "We learn what you sell, to whom, and what a good enquiry is worth to you.",
        },
        {
          title: "Set up and launch",
          text: "Tracking first, then creatives and audiences, then the campaign goes live.",
        },
        {
          title: "Improve every week",
          text: "We read the results, change creatives and audiences, and keep the budget on what works.",
        },
        {
          title: "Review monthly",
          text: "You see the numbers and the next step, and decide together.",
        },
      ],
    },
    outcomes: {
      eyebrow: "What changes",
      title: "What Managed Campaigns Give You.",
      items: [
        { title: "Clear targeting", text: "Your ads reach people who can actually buy from you." },
        {
          title: "Enquiries you can trace",
          text: "You know which ad brought which WhatsApp message.",
        },
        {
          title: "Fresh creatives",
          text: "New videos and images so results do not fade after a few weeks.",
        },
        { title: "Time back", text: "We watch the campaign, so you can run your business." },
      ],
    },
    faq: [
      {
        q: "Is the ad budget included in your fee?",
        a: "No. The budget you spend on Meta is paid to Meta and is separate from our management fee. Our prices are on the price list.",
      },
      {
        q: "Do you promise a number of enquiries?",
        a: "No. Results depend on your offer, price and market. We promise careful setup, weekly work and honest reporting.",
      },
      {
        q: "Can you make the ad videos too?",
        a: "Yes. Our content team makes the videos and images, in Arabic and English.",
      },
      {
        q: "Will enquiries come to WhatsApp?",
        a: "Yes. We can run click-to-WhatsApp campaigns, and with WhatsApp AI automation the first reply can be instant.",
      },
      {
        q: "Do I need my own ad account?",
        a: "Ideally yes, so the account and its history stay yours. We help you set it up.",
      },
      {
        q: "How soon can a campaign start?",
        a: "Once the offer, creatives and tracking are ready. We agree the timeline with you at the start.",
      },
    ],
    cta: {
      title: "Ready to get enquiries from Meta ads?",
      text: "Tell us what you sell and where. We will suggest a first campaign and what it needs.",
      button: "Discuss your campaign",
    },
  },
  ar: {
    seo: {
      title: "إدارة إعلانات ميتا في عُمان: إنستغرام وفيسبوك | إدراك",
      description:
        "إدارة إعلانات ميتا في عُمان: حملات إنستغرام وفيسبوك تُخطَّط وتُطلق وتُحسَّن أسبوعياً، بمحتوى عربي وإنجليزي واستفسارات تصل إلى واتساب.",
    },
    name: "إعلانات ميتا",
    summary: "حملات إنستغرام وفيسبوك تجلب الاستفسارات إلى واتساب، وتُحسَّن كل أسبوع.",
    hero: {
      eyebrow: "إعلانات ميتا · عُمان",
      title: "إدارة إعلانات ميتا في عُمان: إنستغرام وفيسبوك.",
      intro:
        "نخطّط حملاتك على إنستغرام وفيسبوك ونطلقها ونواصل تحسينها، ليرى عرضَك من هم حولك ويراسلونك على واتساب.",
      support: "محتوى بالعربية والإنجليزية، واستفسارات يمكن تتبعها، ومراجعة شهرية واضحة.",
    },
    problem: {
      eyebrow: "الفجوات المعتادة",
      title: "حين تروّج منشوراتك ولا يعود شيء.",
      points: [
        "تُنفق الأموال على منشورات مروَّجة دون جمهور أو عرض أو هدف واضح.",
        "الإعلان يجلب إعجابات ومشاهدات واستفسارات قليلة، ولا أحد يعرف السبب.",
        "المحتوى نفسه يستمر أسابيع، فتنخفض النتائج وترتفع التكلفة.",
        "تصل الاستفسارات إلى واتساب دون ربطها بالإعلان الذي جلبها.",
        "لا أحد يملك الوقت لمراجعة الحملة، فتعمل دون تغيير شهوراً.",
      ],
    },
    offer: {
      eyebrow: "ما الذي يشمله",
      title: "من الحملة الأولى إلى التحسين الأسبوعي.",
      items: [
        {
          title: "خطة الحملة",
          text: "الهدف والجمهور والموقع والعرض، مختارة حسب ما تبيعه ومن يستطيع الشراء.",
        },
        {
          title: "إعداد الحملة",
          text: "الحساب الإعلاني والبيكسل والتتبّع والجماهير والمواضع، مضبوطة من اليوم الأول.",
        },
        {
          title: "المحتوى الإبداعي",
          text: "فيديوهات وصور ونصوص بالعربية والإنجليزية، من فريق المحتوى لدينا وبإنتاج مدعوم بالذكاء الاصطناعي.",
        },
        {
          title: "استفسارات واتساب",
          text: "حملات «انقر للمراسلة على واتساب»، ليتواصل معك المهتمون مباشرة.",
        },
        {
          title: "تحسين أسبوعي",
          text: "نراقب تكلفة الاستفسار، ونوقف ما لا ينجح ونوسّع ما ينجح.",
        },
        {
          title: "مراجعة شهرية",
          text: "تقرير قصير بكلمات بسيطة: ما الذي عمل وماذا جلب وما الذي سنغيّره.",
        },
      ],
    },
    chips: {
      label: "المنصات والصيغ",
      items: [
        "إنستغرام",
        "فيسبوك",
        "إعلانات الريلز",
        "إعلانات الستوري",
        "حملات واتساب",
        "نماذج العملاء المحتملين",
      ],
    },
    process: {
      eyebrow: "كيف نعمل",
      title: "كيف ندير حملاتك.",
      steps: [
        {
          title: "فهم العرض",
          text: "نعرف ما تبيعه ولمن، وكم يساوي لك الاستفسار الجيد.",
        },
        {
          title: "الإعداد والإطلاق",
          text: "التتبّع أولاً، ثم المحتوى والجماهير، ثم تنطلق الحملة.",
        },
        {
          title: "تحسين كل أسبوع",
          text: "نقرأ النتائج ونغيّر المحتوى والجماهير ونبقي الميزانية على ما ينجح.",
        },
        {
          title: "مراجعة شهرية",
          text: "ترى الأرقام والخطوة التالية، ونقرر معاً.",
        },
      ],
    },
    outcomes: {
      eyebrow: "ما الذي يتغيّر",
      title: "ما تمنحه الحملات المُدارة.",
      items: [
        { title: "استهداف واضح", text: "تصل إعلاناتك إلى من يستطيع الشراء منك فعلاً." },
        { title: "استفسارات قابلة للتتبّع", text: "تعرف أي إعلان جلب أي رسالة على واتساب." },
        { title: "محتوى متجدد", text: "فيديوهات وصور جديدة حتى لا تتراجع النتائج بعد أسابيع." },
        { title: "وقت أكثر لك", text: "نراقب نحن الحملة، وتتفرغ أنت لإدارة عملك." },
      ],
    },
    faq: [
      {
        q: "هل ميزانية الإعلان مشمولة في أتعابكم؟",
        a: "لا. الميزانية التي تنفقها على ميتا تُدفع لميتا وهي منفصلة عن أتعاب الإدارة. أسعارنا في قائمة الأسعار.",
      },
      {
        q: "هل تعدون بعدد محدد من الاستفسارات؟",
        a: "لا. النتائج تعتمد على عرضك وسعرك وسوقك. نعد بإعداد دقيق وعمل أسبوعي وتقارير صادقة.",
      },
      {
        q: "هل تصنعون فيديوهات الإعلان أيضاً؟",
        a: "نعم. يصنع فريق المحتوى لدينا الفيديوهات والصور بالعربية والإنجليزية.",
      },
      {
        q: "هل ستصل الاستفسارات إلى واتساب؟",
        a: "نعم. نستطيع تشغيل حملات تفتح المحادثة على واتساب، ومع أتمتة واتساب بالذكاء الاصطناعي يكون الرد الأول فورياً.",
      },
      {
        q: "هل أحتاج إلى حساب إعلاني خاص بي؟",
        a: "يُفضَّل ذلك ليبقى الحساب وتاريخه ملكاً لك. نساعدك في إنشائه.",
      },
      {
        q: "متى يمكن أن تبدأ الحملة؟",
        a: "حين يكون العرض والمحتوى والتتبّع جاهزة. نتفق معك على الجدول في البداية.",
      },
    ],
    cta: {
      title: "جاهز لاستفسارات من إعلانات ميتا؟",
      text: "أخبرنا ماذا تبيع وأين، وسنقترح حملة أولى وما تحتاجه.",
      button: "ناقش حملتك",
    },
  },
};
