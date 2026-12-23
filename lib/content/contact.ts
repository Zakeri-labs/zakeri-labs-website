import { withOverrides } from "@/lib/content/overrides";

const en = {
  hero: {
    eyebrow: "Contact IDRAK",
    title: "Tell Us What Your Business Needs to Improve.",
    intro:
      "You do not need to know the technical solution before contacting us. Tell us what you are trying to improve, and we can start from there.",
    support:
      "It may be sales follow-up, repetitive work, customer communication, product presentation, content or digital visibility.",
  },
  message: {
    title: "Start with the business challenge. Not the technology.",
    text: "We’ll help determine whether the right next step is automation, AI video, content, web and digital work, an IDRAK product or another practical solution.",
  },
  form: {
    title: "Send us a message",
    hint: "We will call or message you on this number.",
    phone: "Phone number",
    successText:
      "We have received your answers and will contact you shortly to discuss the most practical next step.",
  },
  direct: {
    eyebrow: "Direct contact",
    title: "Prefer to Talk Directly?",
    phone: "Phone",
    email: "Email",
    location: "Address",
    address: "{{officeAddress}}",
    directions: "Get directions",
    showMap: "Show map",
    mapTitle: "IDRAK office location on Google Maps",
  },
  next: {
    eyebrow: "What happens next",
    title: "A Simple First Conversation.",
    steps: [
      {
        title: "You Tell Us What You Need",
        text: "Share the business challenge, idea or result you are trying to achieve.",
      },
      {
        title: "We Review the Context",
        text: "We look at your message and determine which IDRAK capability or solution may be relevant.",
      },
      {
        title: "We Discuss the Opportunity",
        text: "If there is a potential fit, we discuss the business need, context and practical options with you.",
      },
      {
        title: "We Define the Next Step",
        text: "That may be a project brief, discovery phase, focused pilot, initial deployment or another appropriate starting point.",
      },
    ],
    linkText: "Want to understand how projects are structured before getting in touch?",
  },
  unsure: {
    eyebrow: "Not sure where to start?",
    title: "Describe the Outcome, Not the Technology.",
    problemLabel: "If your challenge is…",
    areaLabel: "The relevant area is probably…",
    rows: [
      {
        problem: "Too much repetitive work",
        area: "AI & Business Automation",
        href: "/services/ai-business-automation",
      },
      {
        problem: "Off-the-shelf software does not fit how you work",
        area: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        problem: "Leads are not followed up consistently",
        area: "WhatsApp Automation",
        href: "/services/whatsapp-ai-automation",
      },
      {
        problem: "A product or project is difficult to visualise",
        area: "AI Video Production",
        href: "/services/ai-video-production",
      },
      {
        problem: "Your brand needs stronger communication",
        area: "Content & Social Media",
        href: "/services/content-social-media",
      },
      {
        problem: "Your website is not creating visibility or enquiries",
        area: "Web Design",
        href: "/services/web-design",
      },
      {
        problem: "Customers cannot find you on Google or in AI answers",
        area: "SEO & GEO",
        href: "/services/seo-geo",
      },
      {
        problem: "Your ads or boosted posts bring few enquiries",
        area: "Meta Ads",
        href: "/services/meta-ads",
      },
      {
        problem: "Your clinic needs more patient inquiries",
        area: "Lead Generation",
        href: "/services/lead-generation",
      },
    ],
    note: "You do not need to choose the right service yourself. Tell us the problem and we can help identify the right starting point.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Before You Get in Touch",
    items: [
      {
        q: "Do I need to know which service I need?",
        a: "No. Start by telling us what you want to improve. We can help determine the most relevant solution.",
      },
      {
        q: "What information should I include in my message?",
        a: "A brief description of your business, the challenge or opportunity, and what you would like to achieve is enough to start.",
      },
      {
        q: "How soon will I hear back?",
        a: "We read every message and reply by phone or email, usually within one working day.",
      },
      {
        q: "Do all projects start with a discovery or pilot?",
        a: "No. The starting point depends on the type of work. Some projects begin with a clear brief, while others benefit from discovery, a pilot or an initial deployment.",
      },
      {
        q: "Can I contact IDRAK about more than one service?",
        a: "Yes. Some business challenges may involve a combination of automation, content, video or digital solutions.",
      },
      {
        q: "Where is IDRAK based?",
        a: `IDRAK AI Solutions is based in Muscat. Our office: {{officeAddress}}.`,
      },
    ],
  },
};

export type ContactCopy = typeof en;

const ar: ContactCopy = {
  hero: {
    eyebrow: "تواصل مع إدراك",
    title: "أخبرنا بما يحتاج عملك إلى تحسينه.",
    intro:
      "لست بحاجة إلى معرفة الحل التقني قبل التواصل معنا. أخبرنا بما تسعى إلى تحسينه، ونبدأ من هناك.",
    support:
      "قد يكون ذلك متابعة المبيعات، أو العمل المتكرر، أو التواصل مع العملاء، أو عرض المنتج، أو المحتوى، أو الظهور الرقمي.",
  },
  message: {
    title: "ابدأ من تحدي العمل، لا من التقنية.",
    text: "سنساعدك على تحديد ما إذا كانت الخطوة التالية المناسبة هي الأتمتة أو فيديو الذكاء الاصطناعي أو المحتوى أو أعمال الويب والرقمية أو أحد منتجات إدراك أو حلاً عملياً آخر.",
  },
  form: {
    title: "أرسل لنا رسالة",
    hint: "سنتصل بك أو نراسلك على هذا الرقم.",
    phone: "رقم الهاتف",
    successText: "وصلتنا إجاباتك، وسنتواصل معك قريباً لمناقشة الخطوة التالية الأكثر عملية.",
  },
  direct: {
    eyebrow: "تواصل مباشر",
    title: "تفضّل الحديث مباشرة؟",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    location: "العنوان",
    address: "{{officeAddress}}",
    directions: "الاتجاهات إلى مكتبنا",
    showMap: "عرض الخريطة",
    mapTitle: "موقع مكتب إدراك على خرائط جوجل",
  },
  next: {
    eyebrow: "ماذا يحدث بعد ذلك",
    title: "محادثة أولى بسيطة.",
    steps: [
      {
        title: "تخبرنا بما تحتاجه",
        text: "شاركنا تحدي العمل أو الفكرة أو النتيجة التي تسعى إليها.",
      },
      {
        title: "نراجع السياق",
        text: "نطّلع على رسالتك ونحدّد أيّ قدرة أو حل من إدراك قد يكون مناسباً.",
      },
      {
        title: "نناقش الفرصة",
        text: "إن كان هناك توافق محتمل، نناقش معك حاجة العمل والسياق والخيارات العملية.",
      },
      {
        title: "نحدّد الخطوة التالية",
        text: "قد تكون موجز مشروع، أو مرحلة استكشاف، أو تجربة أولية مركّزة، أو إطلاقاً أوّلياً، أو نقطة بداية مناسبة أخرى.",
      },
    ],
    linkText: "تودّ فهم كيف تُنظَّم المشاريع قبل التواصل معنا؟",
  },
  unsure: {
    eyebrow: "لست متأكداً من أين تبدأ؟",
    title: "صِف النتيجة، لا التقنية.",
    problemLabel: "إذا كان تحدّيك…",
    areaLabel: "فالمجال المناسب غالباً…",
    rows: [
      {
        problem: "عمل متكرر كثير",
        area: "أتمتة الأعمال بالذكاء الاصطناعي",
        href: "/services/ai-business-automation",
      },
      {
        problem: "البرامج الجاهزة لا تناسب طريقة عملك",
        area: "تطوير البرمجيات المخصّصة",
        href: "/services/custom-software-development",
      },
      {
        problem: "العملاء المحتملون لا تتم متابعتهم بانتظام",
        area: "أتمتة واتساب بالذكاء الاصطناعي",
        href: "/services/whatsapp-ai-automation",
      },
      {
        problem: "يصعب تصوّر منتج أو مشروع",
        area: "إنتاج الفيديو بالذكاء الاصطناعي",
        href: "/services/ai-video-production",
      },
      {
        problem: "علامتك تحتاج إلى تواصل أقوى",
        area: "المحتوى ووسائل التواصل الاجتماعي",
        href: "/services/content-social-media",
      },
      {
        problem: "موقعك لا يحقق ظهوراً أو استفسارات",
        area: "تصميم المواقع",
        href: "/services/web-design",
      },
      {
        problem: "العملاء لا يجدونك في Google أو في إجابات الذكاء الاصطناعي",
        area: "SEO وGEO",
        href: "/services/seo-geo",
      },
      {
        problem: "إعلاناتك أو منشوراتك المروَّجة لا تجلب استفسارات كافية",
        area: "إعلانات ميتا",
        href: "/services/meta-ads",
      },
      {
        problem: "عيادتك تحتاج إلى استفسارات مرضى أكثر",
        area: "توليد العملاء المحتملين",
        href: "/services/lead-generation",
      },
    ],
    note: "لست بحاجة إلى اختيار الخدمة المناسبة بنفسك. أخبرنا بالمشكلة وسنساعدك على تحديد نقطة البداية الصحيحة.",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "قبل أن تتواصل معنا",
    items: [
      {
        q: "هل أحتاج إلى معرفة الخدمة التي أحتاجها؟",
        a: "لا. ابدأ بإخبارنا بما تريد تحسينه، وسنساعدك على تحديد الحل الأنسب.",
      },
      {
        q: "ما المعلومات التي يجب أن أضمّنها في رسالتي؟",
        a: "يكفي وصف موجز لعملك، والتحدي أو الفرصة، وما تودّ تحقيقه للبدء.",
      },
      {
        q: "متى سأتلقى الرد؟",
        a: "نقرأ كل رسالة ونردّ بالهاتف أو البريد الإلكتروني، عادةً خلال يوم عمل واحد.",
      },
      {
        q: "هل تبدأ جميع المشاريع بمرحلة استكشاف أو تجربة أولية؟",
        a: "لا. تعتمد نقطة البداية على نوع العمل. بعض المشاريع تبدأ بموجز واضح، وبعضها يستفيد من الاستكشاف أو التجربة الأولية أو الإطلاق الأوّلي.",
      },
      {
        q: "هل يمكنني التواصل مع إدراك بشأن أكثر من خدمة؟",
        a: "نعم. قد تتطلب بعض تحديات العمل مزيجاً من الأتمتة أو المحتوى أو الفيديو أو الحلول الرقمية.",
      },
      {
        q: "أين يقع مقر إدراك؟",
        a: `يقع مقرّ إدراك للحلول الذكية في مسقط، وعنوان مكتبنا: {{officeAddress}}.`,
      },
    ],
  },
};

export const CONTACT = withOverrides("contact", { en, ar });
