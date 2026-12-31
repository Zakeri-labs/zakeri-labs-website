import { withOverrides } from "@/lib/content/overrides";

const en = {
  hero: {
    eyebrow: "IDRAK Services",
    title: "AI & Digital Solutions Built Around Real Business Needs.",
    intro:
      "We help businesses use AI, automation, content and digital technology to increase sales, reduce repetitive work, improve customer journeys and present their products more effectively.",
    support:
      "We do not start with a technology or a predefined package. We start with the business challenge, then build the most practical solution around it.",
    secondary: "Explore Our Services",
    imageAlt: "The IDRAK ribbon inside a white arch overlooking the Omani coast",
  },
  overview: {
    eyebrow: "What we do",
    title: "Every Service, One Goal: Real Business Value.",
    intro:
      "Different business challenges require different solutions. Our services cover operations, customer acquisition, brand communication and digital visibility.",
    cards: [
      {
        title: "Custom Software Development",
        text: "Business software, CRM, dashboards and portals built around the way your company actually works.",
        cta: "Explore Custom Software",
        href: "/services/custom-software-development",
      },
      {
        title: "AI & Business Automation",
        text: "Automate approvals, documents, data entry and reports across your systems, with AI where it helps.",
        cta: "Explore Automation",
        href: "/services/ai-business-automation",
      },
      {
        title: "WhatsApp Automation",
        text: "An AI assistant on WhatsApp that answers, qualifies, updates your CRM and follows up.",
        cta: "Explore WhatsApp Automation",
        href: "/services/whatsapp-ai-automation",
      },
      {
        title: "AI Video Production",
        text: "Turn ideas, products and future experiences into compelling visual stories.",
        cta: "Explore AI Video",
        href: "/services/ai-video-production",
      },
      {
        title: "Content & Social Media",
        text: "Build a consistent brand presence around your audience, product and commercial goals.",
        cta: "Explore Content",
        href: "/services/content-social-media",
      },
      {
        title: "Web Design",
        text: "Fast, bilingual websites and landing pages built to turn visits into enquiries.",
        cta: "Explore Web Design",
        href: "/services/web-design",
      },
      {
        title: "SEO & GEO",
        text: "Get found on Google, in local search and in AI-generated answers.",
        cta: "Explore SEO & GEO",
        href: "/services/seo-geo",
      },
      {
        title: "Meta Ads",
        text: "Instagram and Facebook campaigns that bring enquiries to your WhatsApp.",
        cta: "Explore Meta Ads",
        href: "/services/meta-ads",
      },
      {
        title: "Lead Generation",
        text: "Medical Lead Generation: interested patients for your clinic, sent to your WhatsApp.",
        cta: "Explore Lead Generation",
        href: "/services/lead-generation",
      },
    ],
  },
  automation: {
    eyebrow: "Custom software development",
    title: "Software Built Around the Way You Work.",
    intro:
      "For medium and large companies that need systems built around their actual workflows, teams and business processes.",
    paragraphs: [
      "Instead of forcing your business into generic software, we design practical systems around how your company actually operates.",
      "That can include workflow automation, internal tools, CRM processes, dashboards, integrations and AI-assisted functions where they create real value.",
    ],
    benefits: [
      {
        title: "Less Manual Work",
        text: "Reduce repetitive tasks, hand-offs and unnecessary administration.",
      },
      {
        title: "Connected Information",
        text: "Bring workflows, customer information and business processes into a more organised system.",
      },
      {
        title: "Faster Development With AI",
        text: "Use modern AI-assisted development to build useful internal solutions faster and more efficiently.",
      },
    ],
    applicationsLabel: "Possible applications",
    applications: [
      "Workflow automation",
      "Internal business software",
      "CRM processes",
      "Approvals and task flows",
      "Dashboards and reporting",
      "System integrations",
      "AI-assisted workflows",
    ],
    advantage: "A closer fit to your business, with custom software made more accessible.",
    cta: "Discuss a Software Project",
    imageAlt: "Documents flowing through connected process blocks into a laptop dashboard",
  },
  whatsapp: {
    label: "Featured automation solution",
    title: "Sales & Follow-up on WhatsApp",
    subtitle: "Turn Customer Conversations Into an Organised Sales Flow.",
    paragraphs: [
      "WhatsApp may already be where your customers ask questions, request prices and decide whether to buy.",
      "We connect those conversations to a structured workflow that can answer enquiries, introduce products, capture requests, connect customer information to your CRM and support consistent follow-up.",
    ],
    flow: [
      "Customer Enquiry",
      "Product Introduction",
      "Pricing",
      "Request Captured",
      "CRM",
      "Follow-up",
    ],
    support:
      "Cases that need human input are handed over to your team, so automation supports the conversation instead of blocking it.",
    advantage: "Connected customer information and more consistent sales follow-up.",
    cta: "Discuss WhatsApp Automation",
    imageAlt: "A WhatsApp conversation connected to a CRM record through each sales step",
  },
  video: {
    eyebrow: "AI video production",
    title: "Show the Experience of Owning Your Product.",
    intro:
      "Turn products, projects and ideas into visual experiences before traditional filming is practical or even possible.",
    main: "AI video combines advertising storytelling with cinematic visuals to make product value easier to see, understand and imagine.",
    suitableLabel: "Suitable for",
    suitable: [
      {
        title: "Real Estate & Off-Plan Projects",
        text: "Show spaces and experiences before construction is complete.",
      },
      {
        title: "Luxury & Consumer Brands",
        text: "Create distinctive visual stories around products.",
      },
      {
        title: "Healthcare",
        text: "Present services, environments and customer experiences more effectively.",
      },
      { title: "Hotels & Interiors", text: "Visualise spaces, atmosphere and experiences." },
      {
        title: "Industrial Products",
        text: "Present complex products in clearer and more engaging ways.",
      },
    ],
    benefit: "Less reliance on actors, locations, equipment and physical sets.",
    advantage: "Bring ideas to life when filming would be costly, difficult or not yet possible.",
    cta: "Discuss an AI Video Project",
    imageAlt:
      "A villa interior shown half as an architectural sketch and half as a finished cinematic render",
  },
  content: {
    eyebrow: "Content & social media",
    title: "Turn Attention Into an Ongoing Brand Relationship.",
    intro:
      "A consistent presence needs more than individual posts. It needs a clear connection between your product, audience, message and commercial goal.",
    paragraphs: [
      "We support the process from ideas and AI-assisted content production to publishing plans and management of your brand's digital presence.",
      "Each topic, message and format is chosen around what your business is trying to communicate and achieve.",
    ],
    flow: ["Ideation", "Content Production", "Publishing & Management"],
    includesLabel: "What this can include",
    includes: [
      "Content strategy and planning",
      "Social media content",
      "AI-assisted content production",
      "Campaign concepts",
      "Publishing plans",
      "Brand storytelling",
      "Content management",
    ],
    aiNote:
      "AI helps us generate more varied ideas and distinctive creative executions. Strategy, brand direction and commercial goals still guide the work.",
    advantage:
      "Visual creativity within a consistent plan to build visibility, interest and customer demand.",
    cta: "Discuss Your Content",
    imageAlt: "Three content cards — ideation, production and publishing — above a content plan",
  },
  web: {
    eyebrow: "Web design, SEO & GEO",
    title: "A Clear Path From Search to Enquiry.",
    intro:
      "Your website should do more than look good. It should help people discover your business, understand your offer and take the next step.",
    main: "We build engaging, interactive websites aligned with your brand and focused on visibility and customer acquisition.",
    columns: [
      {
        title: "Web Design",
        text: "Engaging websites designed around your brand, audience and customer journey.",
      },
      {
        title: "SEO",
        text: "Improve visibility in traditional search engines and make important pages easier to discover.",
      },
      {
        title: "GEO",
        text: "Optimise content so your business has a stronger opportunity to appear in AI-generated answers and AI-driven discovery experiences.",
      },
    ],
    advantage: "Design, discoverability and a clear route to calls, enquiries or orders.",
    cta: "Discuss Your Website",
    imageAlt: "A laptop showing a website, connected to a search bar and a call button",
  },
  products: {
    eyebrow: "Looking for a ready-made solution?",
    title: "Explore IDRAK Products.",
    text: "Alongside custom services, IDRAK develops ready-made products for business needs that are shared across specific industries.",
  },
  approach: {
    eyebrow: "Our approach",
    title: "Start With the Business Need, Not the Technology.",
    intro:
      "AI, automation or a new website is not automatically the answer. We first understand what the business needs to improve and then choose the right solution.",
    steps: [
      {
        tag: "Understand",
        title: "Understand the Challenge",
        text: "Understand the business challenge, customer journey, workflow or commercial objective.",
      },
      {
        tag: "Define",
        title: "Choose the Right Starting Point",
        text: "Identify the most useful solution and the right scope to begin with.",
      },
      {
        tag: "Build",
        title: "Build & Deploy",
        text: "Develop, produce or implement the solution around real business use.",
      },
      {
        tag: "Expand",
        title: "Expand What Works",
        text: "Measure what works, refine it and expand where more value can be created.",
      },
    ],
    note: "Depending on the project, collaboration can begin with a pilot, initial deployment or another practical model suited to the scope.",
  },
  which: {
    eyebrow: "Not sure where to start?",
    title: "Start With the Outcome You Need.",
    needLabel: "Business need",
    serviceLabel: "Recommended service",
    rows: [
      {
        need: "Off-the-shelf software does not fit how your company works",
        service: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        need: "Too much repetitive work or disconnected processes",
        service: "AI & Business Automation",
        href: "/services/ai-business-automation",
      },
      {
        need: "Leads or customers are not being followed up consistently",
        service: "WhatsApp Automation",
        href: "/services/whatsapp-ai-automation",
      },
      {
        need: "Your product or project is difficult to visualise or present",
        service: "AI Video Production",
        href: "/services/ai-video-production",
      },
      {
        need: "Your brand needs stronger visibility and communication",
        service: "Content & Social Media",
        href: "/services/content-social-media",
      },
      {
        need: "Your website is not generating enough discovery or enquiries",
        service: "Web Design",
        href: "/services/web-design",
      },
      {
        need: "Customers cannot find you on Google or in AI answers",
        service: "SEO & GEO",
        href: "/services/seo-geo",
      },
      {
        need: "You boost posts but get few enquiries",
        service: "Meta Ads",
        href: "/services/meta-ads",
      },
      {
        need: "You run a clinic and want more patient inquiries",
        service: "Lead Generation",
        href: "/services/lead-generation",
      },
    ],
    note: "You do not need to know the technical solution before contacting us. Start with the business challenge.",
    cta: "Tell Us What You Need",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common Questions",
    items: [
      {
        q: "Do you only build AI solutions?",
        a: "No. AI is one part of the toolkit. We use it where it creates practical value, alongside automation, software, content, web design and other digital solutions.",
      },
      {
        q: "Do we need to know exactly which service we need?",
        a: "No. You can start with the business challenge. We can then determine which service or combination of services makes the most sense.",
      },
      {
        q: "Can you build a custom solution around our existing tools?",
        a: "Yes. Custom automation can work around existing workflows, CRM systems, forms, spreadsheets, APIs and internal tools where appropriate.",
      },
      {
        q: "Can AI video be used before a product or project physically exists?",
        a: "Yes. One of its strongest applications is visualising products, spaces and experiences that are difficult, costly or not yet possible to film traditionally.",
      },
      {
        q: "Do you provide both content strategy and production?",
        a: "Yes. Content and social media work can include ideation, planning, production, publishing and ongoing management depending on the scope.",
      },
      {
        q: "What is GEO?",
        a: "Generative Engine Optimisation focuses on structuring and improving content so it can be discovered and understood in AI-generated answers and AI-driven search experiences.",
      },
      {
        q: "Do you work only with companies in Oman?",
        a: "IDRAK is based in Oman and works with businesses based on project fit and scope.",
      },
    ],
  },
  final: {
    eyebrow: "Let’s talk",
    title: "What Business Challenge Are You Trying to Solve?",
    text: "Tell us where your business is losing time, missing opportunities or struggling to communicate value. We’ll help identify the most practical way forward.",
  },
};

export type ServicesCopy = typeof en;

const ar: ServicesCopy = {
  hero: {
    eyebrow: "خدمات إدراك",
    title: "حلول ذكاء اصطناعي ورقمية مبنية حول احتياجات العمل الحقيقية.",
    intro:
      "نساعد الشركات على توظيف الذكاء الاصطناعي والأتمتة والمحتوى والتقنية الرقمية لزيادة المبيعات، وتقليل العمل المتكرر، وتحسين رحلة العميل، وعرض منتجاتها بفاعلية أكبر.",
    support:
      "لا نبدأ من تقنية بعينها أو باقة جاهزة. نبدأ من تحدي العمل، ثم نبني الحل الأكثر عملية حوله.",
    secondary: "استكشف خدماتنا",
    imageAlt: "رمز إدراك داخل قوس أبيض يطل على الساحل العُماني",
  },
  overview: {
    eyebrow: "ماذا نقدّم",
    title: "كل خدماتنا، وهدف واحد: قيمة حقيقية لعملك.",
    intro:
      "التحديات المختلفة تحتاج إلى حلول مختلفة. تغطي خدماتنا العمليات، واستقطاب العملاء، والتواصل مع العلامة، والظهور الرقمي.",
    cards: [
      {
        title: "تطوير البرمجيات المخصّصة",
        text: "برمجيات أعمال وأنظمة CRM ولوحات متابعة وبوابات مبنية حول الطريقة التي تعمل بها شركتك فعلاً.",
        cta: "استكشف البرمجيات المخصّصة",
        href: "/services/custom-software-development",
      },
      {
        title: "أتمتة الأعمال بالذكاء الاصطناعي",
        text: "أتمتة الموافقات والمستندات وإدخال البيانات والتقارير بين أنظمتك، مع الذكاء الاصطناعي حيث يفيد.",
        cta: "استكشف الأتمتة",
        href: "/services/ai-business-automation",
      },
      {
        title: "أتمتة واتساب",
        text: "مساعد ذكي على واتساب يرد ويؤهّل العملاء ويحدّث CRM ويتابع.",
        cta: "استكشف أتمتة واتساب",
        href: "/services/whatsapp-ai-automation",
      },
      {
        title: "إنتاج الفيديو بالذكاء الاصطناعي",
        text: "حوّل الأفكار والمنتجات والتجارب المستقبلية إلى قصص بصرية مقنعة.",
        cta: "استكشف الفيديو",
        href: "/services/ai-video-production",
      },
      {
        title: "المحتوى ووسائل التواصل الاجتماعي",
        text: "ابنِ حضوراً متسقاً لعلامتك حول جمهورك ومنتجك وأهدافك التجارية.",
        cta: "استكشف المحتوى",
        href: "/services/content-social-media",
      },
      {
        title: "تصميم المواقع",
        text: "مواقع وصفحات هبوط سريعة بلغتين، مصمّمة لتحويل الزيارات إلى استفسارات.",
        cta: "استكشف تصميم المواقع",
        href: "/services/web-design",
      },
      {
        title: "SEO وGEO",
        text: "الظهور في Google والبحث المحلي وفي إجابات الذكاء الاصطناعي.",
        cta: "استكشف SEO وGEO",
        href: "/services/seo-geo",
      },
      {
        title: "إعلانات ميتا",
        text: "حملات إنستغرام وفيسبوك تجلب الاستفسارات إلى واتساب.",
        cta: "استكشف إعلانات ميتا",
        href: "/services/meta-ads",
      },
      {
        title: "توليد العملاء المحتملين",
        text: "استقطاب المرضى للعيادات: مهتمون يراسلون عيادتك على واتساب.",
        cta: "استكشف الخدمة",
        href: "/services/lead-generation",
      },
    ],
  },
  automation: {
    eyebrow: "تطوير البرمجيات المخصّصة",
    title: "برمجيات مبنية حول طريقة عملك.",
    intro:
      "للشركات المتوسطة والكبيرة التي تحتاج إلى أنظمة مبنية حول سير عملها وفرقها وعملياتها الفعلية.",
    paragraphs: [
      "بدلاً من إجبار عملك على برمجيات عامة، نصمّم أنظمة عملية حول الطريقة التي تعمل بها شركتك فعلاً.",
      "قد يشمل ذلك أتمتة سير العمل، والأدوات الداخلية، وعمليات CRM، ولوحات المتابعة، والتكاملات، ووظائف مدعومة بالذكاء الاصطناعي حيث تصنع قيمة حقيقية.",
    ],
    benefits: [
      {
        title: "عمل يدوي أقل",
        text: "تقليل المهام المتكررة وعمليات التسليم والأعمال الإدارية غير الضرورية.",
      },
      {
        title: "معلومات مترابطة",
        text: "جمع سير العمل ومعلومات العملاء وعمليات العمل في نظام أكثر تنظيماً.",
      },
      {
        title: "تطوير أسرع بالذكاء الاصطناعي",
        text: "توظيف التطوير الحديث المدعوم بالذكاء الاصطناعي لبناء حلول داخلية مفيدة بسرعة وكفاءة أكبر.",
      },
    ],
    applicationsLabel: "تطبيقات ممكنة",
    applications: [
      "أتمتة سير العمل",
      "برمجيات أعمال داخلية",
      "عمليات CRM",
      "الموافقات وتدفق المهام",
      "لوحات المتابعة والتقارير",
      "تكامل الأنظمة",
      "سير عمل مدعوم بالذكاء الاصطناعي",
    ],
    advantage: "ملاءمة أقرب لعملك، مع برمجيات مخصّصة أصبحت في المتناول.",
    cta: "ناقش مشروع برمجيات",
    imageAlt: "مستندات تتدفق عبر مراحل عمل مترابطة إلى لوحة تحكم على حاسوب محمول",
  },
  whatsapp: {
    label: "حل أتمتة مميّز",
    title: "المبيعات والمتابعة عبر واتساب",
    subtitle: "حوّل محادثات العملاء إلى مسار مبيعات منظّم.",
    paragraphs: [
      "ربما يكون واتساب بالفعل المكان الذي يطرح فيه عملاؤك أسئلتهم ويطلبون الأسعار ويقرّرون الشراء.",
      "نربط هذه المحادثات بسير عمل منظّم يمكنه الرد على الاستفسارات، وتعريف العملاء بالمنتجات، وتسجيل الطلبات، وربط معلومات العملاء بنظام CRM، ودعم متابعة منتظمة.",
    ],
    flow: ["استفسار العميل", "تعريف بالمنتج", "التسعير", "تسجيل الطلب", "CRM", "المتابعة"],
    support:
      "الحالات التي تحتاج إلى تدخّل بشري تُحال إلى فريقك، فتدعم الأتمتة المحادثة بدلاً من أن تعيقها.",
    advantage: "معلومات عملاء مترابطة ومتابعة مبيعات أكثر انتظاماً.",
    cta: "ناقش أتمتة واتساب",
    imageAlt: "محادثة واتساب مرتبطة بسجل CRM عبر كل مرحلة من مراحل البيع",
  },
  video: {
    eyebrow: "إنتاج الفيديو بالذكاء الاصطناعي",
    title: "اعرض تجربة امتلاك منتجك.",
    intro:
      "حوّل المنتجات والمشاريع والأفكار إلى تجارب بصرية قبل أن يصبح التصوير التقليدي عملياً أو حتى ممكناً.",
    main: "يجمع فيديو الذكاء الاصطناعي بين السرد الإعلاني والمشاهد السينمائية ليجعل قيمة المنتج أسهل رؤيةً وفهماً وتخيّلاً.",
    suitableLabel: "مناسب لـ",
    suitable: [
      {
        title: "المشاريع العقارية والبيع على الخارطة",
        text: "اعرض المساحات والتجارب قبل اكتمال البناء.",
      },
      { title: "العلامات الفاخرة والاستهلاكية", text: "اصنع قصصاً بصرية مميّزة حول المنتجات." },
      { title: "الرعاية الصحية", text: "اعرض الخدمات والبيئات وتجربة المراجعين بفاعلية أكبر." },
      { title: "الفنادق والتصميم الداخلي", text: "جسّد المساحات والأجواء والتجارب بصرياً." },
      { title: "المنتجات الصناعية", text: "اعرض المنتجات المعقّدة بطريقة أوضح وأكثر جاذبية." },
    ],
    benefit: "اعتماد أقل على الممثلين ومواقع التصوير والمعدات والديكورات.",
    advantage: "حوّل الأفكار إلى واقع مرئي عندما يكون التصوير مكلفاً أو صعباً أو غير ممكن بعد.",
    cta: "ناقش مشروع فيديو بالذكاء الاصطناعي",
    imageAlt: "تصميم داخلي لفيلا نصفه رسم معماري ونصفه مشهد سينمائي مكتمل",
  },
  content: {
    eyebrow: "المحتوى ووسائل التواصل الاجتماعي",
    title: "حوّل الانتباه إلى علاقة مستمرة مع علامتك.",
    intro:
      "الحضور المتسق يحتاج إلى أكثر من منشورات متفرقة؛ يحتاج إلى رابط واضح بين منتجك وجمهورك ورسالتك وهدفك التجاري.",
    paragraphs: [
      "ندعم العملية من الأفكار وإنتاج المحتوى بمساعدة الذكاء الاصطناعي إلى خطط النشر وإدارة الحضور الرقمي لعلامتك.",
      "نختار كل موضوع ورسالة وصيغة حول ما يسعى عملك إلى إيصاله وتحقيقه.",
    ],
    flow: ["توليد الأفكار", "إنتاج المحتوى", "النشر والإدارة"],
    includesLabel: "ما يمكن أن يشمله العمل",
    includes: [
      "استراتيجية المحتوى وتخطيطه",
      "محتوى وسائل التواصل الاجتماعي",
      "إنتاج المحتوى بمساعدة الذكاء الاصطناعي",
      "أفكار الحملات",
      "خطط النشر",
      "سرد قصة العلامة",
      "إدارة المحتوى",
    ],
    aiNote:
      "يساعدنا الذكاء الاصطناعي على توليد أفكار أكثر تنوعاً وتنفيذ إبداعي أكثر تميّزاً، بينما تبقى الاستراتيجية وتوجّه العلامة والأهداف التجارية هي ما يقود العمل.",
    advantage: "إبداع بصري ضمن خطة متسقة لبناء الظهور والاهتمام والطلب.",
    cta: "ناقش محتواك",
    imageAlt: "ثلاث بطاقات محتوى — الفكرة والإنتاج والنشر — فوق خطة محتوى",
  },
  web: {
    eyebrow: "تصميم المواقع وSEO وGEO",
    title: "طريق واضح من البحث إلى الاستفسار.",
    intro:
      "يجب أن يفعل موقعك أكثر من أن يبدو جميلاً؛ عليه أن يساعد الناس على اكتشاف عملك وفهم عرضك واتخاذ الخطوة التالية.",
    main: "نبني مواقع جذابة وتفاعلية متوافقة مع علامتك، تركّز على الظهور واستقطاب العملاء.",
    columns: [
      { title: "تصميم المواقع", text: "مواقع جذابة مصمّمة حول علامتك وجمهورك ورحلة عميلك." },
      {
        title: "SEO",
        text: "تحسين الظهور في محركات البحث التقليدية وتسهيل اكتشاف الصفحات المهمة.",
      },
      {
        title: "GEO",
        text: "تهيئة المحتوى ليحظى عملك بفرصة أقوى للظهور في الإجابات التي يولّدها الذكاء الاصطناعي وتجارب البحث المعتمدة عليه.",
      },
    ],
    advantage: "تصميم وقابلية اكتشاف ومسار واضح إلى الاتصال أو الاستفسار أو الطلب.",
    cta: "ناقش موقعك الإلكتروني",
    imageAlt: "حاسوب محمول يعرض موقعاً مرتبطاً بشريط بحث وزر اتصال",
  },
  products: {
    eyebrow: "تبحث عن حل جاهز؟",
    title: "استكشف منتجات إدراك.",
    text: "إلى جانب الخدمات المخصّصة، تطوّر إدراك منتجات جاهزة لاحتياجات مشتركة بين قطاعات محددة.",
  },
  approach: {
    eyebrow: "منهجنا",
    title: "ابدأ من حاجة العمل، لا من التقنية.",
    intro:
      "الذكاء الاصطناعي أو الأتمتة أو موقع جديد ليست الإجابة تلقائياً. نفهم أولاً ما يحتاج العمل إلى تحسينه، ثم نختار الحل المناسب.",
    steps: [
      {
        tag: "الفهم",
        title: "فهم التحدي",
        text: "فهم تحدي العمل أو رحلة العميل أو سير العمل أو الهدف التجاري.",
      },
      {
        tag: "التحديد",
        title: "اختيار نقطة البداية المناسبة",
        text: "تحديد الحل الأكثر فائدة والنطاق المناسب للبدء.",
      },
      {
        tag: "البناء",
        title: "البناء والإطلاق",
        text: "تطوير الحل أو إنتاجه أو تنفيذه حول الاستخدام الفعلي في العمل.",
      },
      {
        tag: "التوسّع",
        title: "توسيع ما ينجح",
        text: "قياس ما ينجح وتحسينه وتوسيعه حيث يمكن صنع قيمة أكبر.",
      },
    ],
    note: "بحسب المشروع، يمكن أن يبدأ التعاون بتجربة أولية أو إطلاق أوّلي أو نموذج عملي آخر يناسب النطاق.",
  },
  which: {
    eyebrow: "لست متأكداً من أين تبدأ؟",
    title: "ابدأ من النتيجة التي تحتاجها.",
    needLabel: "حاجة العمل",
    serviceLabel: "الخدمة المقترحة",
    rows: [
      {
        need: "البرامج الجاهزة لا تناسب طريقة عمل شركتك",
        service: "تطوير البرمجيات المخصّصة",
        href: "/services/custom-software-development",
      },
      {
        need: "عمل متكرر كثير أو عمليات غير مترابطة",
        service: "أتمتة الأعمال بالذكاء الاصطناعي",
        href: "/services/ai-business-automation",
      },
      {
        need: "العملاء المحتملون أو الحاليون لا تتم متابعتهم بانتظام",
        service: "أتمتة واتساب بالذكاء الاصطناعي",
        href: "/services/whatsapp-ai-automation",
      },
      {
        need: "يصعب تصوّر منتجك أو مشروعك أو عرضه",
        service: "إنتاج الفيديو بالذكاء الاصطناعي",
        href: "/services/ai-video-production",
      },
      {
        need: "علامتك تحتاج إلى ظهور وتواصل أقوى",
        service: "المحتوى ووسائل التواصل الاجتماعي",
        href: "/services/content-social-media",
      },
      {
        need: "موقعك لا يحقق اكتشافاً أو استفسارات كافية",
        service: "تصميم المواقع",
        href: "/services/web-design",
      },
      {
        need: "العملاء لا يجدونك في Google أو في إجابات الذكاء الاصطناعي",
        service: "SEO وGEO",
        href: "/services/seo-geo",
      },
      {
        need: "تروّج منشوراتك ولا تصلك استفسارات كافية",
        service: "إعلانات ميتا",
        href: "/services/meta-ads",
      },
      {
        need: "لديك عيادة وتريد استفسارات مرضى أكثر",
        service: "توليد العملاء المحتملين",
        href: "/services/lead-generation",
      },
    ],
    note: "لست بحاجة إلى معرفة الحل التقني قبل التواصل معنا. ابدأ من تحدي عملك.",
    cta: "أخبرنا بما تحتاجه",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    title: "أسئلة شائعة",
    items: [
      {
        q: "هل تبنون حلول ذكاء اصطناعي فقط؟",
        a: "لا. الذكاء الاصطناعي جزء من مجموعة الأدوات. نستخدمه حيث يصنع قيمة عملية، إلى جانب الأتمتة والبرمجيات والمحتوى وتصميم المواقع وحلول رقمية أخرى.",
      },
      {
        q: "هل نحتاج إلى معرفة الخدمة التي نحتاجها بالضبط؟",
        a: "لا. يمكنك البدء من تحدي العمل، ثم نحدد الخدمة أو مزيج الخدمات الأنسب.",
      },
      {
        q: "هل يمكنكم بناء حل مخصّص حول أدواتنا الحالية؟",
        a: "نعم. يمكن للأتمتة المخصّصة أن تعمل حول سير العمل الحالي وأنظمة CRM والنماذج وجداول البيانات وواجهات API والأدوات الداخلية حيثما كان ذلك مناسباً.",
      },
      {
        q: "هل يمكن استخدام فيديو الذكاء الاصطناعي قبل وجود المنتج أو المشروع فعلياً؟",
        a: "نعم. من أقوى تطبيقاته تجسيد المنتجات والمساحات والتجارب التي يصعب تصويرها بالطرق التقليدية، أو يكون تصويرها مكلفاً أو غير ممكن بعد.",
      },
      {
        q: "هل تقدّمون استراتيجية المحتوى وإنتاجه معاً؟",
        a: "نعم. قد يشمل عمل المحتوى ووسائل التواصل توليد الأفكار والتخطيط والإنتاج والنشر والإدارة المستمرة بحسب النطاق.",
      },
      {
        q: "ما هو GEO؟",
        a: "تحسين الظهور في محركات الذكاء الاصطناعي التوليدي (GEO) يركّز على هيكلة المحتوى وتحسينه ليُكتشف ويُفهم في الإجابات التي يولّدها الذكاء الاصطناعي وتجارب البحث المعتمدة عليه.",
      },
      {
        q: "هل تعملون مع الشركات في عُمان فقط؟",
        a: "إدراك مقرّها عُمان، وتعمل مع الشركات بحسب ملاءمة المشروع ونطاقه.",
      },
    ],
  },
  final: {
    eyebrow: "لنتحدث",
    title: "ما التحدي الذي تسعى إلى حلّه في عملك؟",
    text: "أخبرنا أين يخسر عملك الوقت، أو يفوّت الفرص، أو يواجه صعوبة في إيصال قيمته. سنساعدك على تحديد الطريق الأكثر عملية.",
  },
};

export const SERVICES = withOverrides("services", { en, ar });
