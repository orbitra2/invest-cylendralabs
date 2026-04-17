export type Locale = "en" | "ar";

export type ProductStatus = "core" | "current" | "development" | "future";

export const statusColors: Record<ProductStatus, string> = {
  core: "bg-primary/15 text-primary",
  current: "bg-emerald-500/15 text-emerald-400",
  development: "bg-blue-500/15 text-blue-300",
  future: "bg-muted text-muted-foreground",
};

export const siteContent = {
  en: {
    nav: {
      links: [
        { label: "Ecosystem", href: "#ecosystem" },
        { label: "Products", href: "#products" },
        { label: "Why Cylendra", href: "#why-cylendra" },
        { label: "Technology", href: "#technology" },
        { label: "Roadmap", href: "#roadmap" },
        { label: "Investors", href: "#investors" },
      ],
      cta: "Request Investor Access",
      secondaryCta: "View Investor Thesis",
      language: "AR",
    },
    hero: {
      label: "Cylendra Labs",
      titleBefore: "Building the",
      titleAccent: "Operating System",
      titleAfter: "for Trading",
      description:
        "An investor-ready, AI-native product architecture built as connected lifecycle layers: education, engagement, decision intelligence, and retention orchestration.",
      credibility:
        "Built with connected product layers, structured for lifecycle orchestration, and positioned for disciplined execution.",
      primaryCta: "Explore the Ecosystem",
      secondaryCta: "Explore the Round",
      trust: ["AI SaaS Factory", "Connected Ecosystem", "Investor Infrastructure in Place"],
    },
    problem: {
      label: "The Problem",
      title: "Retail Trading Is Still",
      accent: "Operationally Fragmented",
      description:
        "The market does not suffer from too few tools. It suffers from disconnected workflows, missing behavioral guidance, and no lifecycle memory.",
      cards: [
        { title: "Fragmented Learning", desc: "Knowledge is spread across channels with no structured progression path." },
        { title: "Disconnected Decisions", desc: "Signals, analysis, and execution happen in separate systems with no continuity." },
        { title: "No Behavioral Guidance", desc: "Users are expected to self-manage risk and discipline without support loops." },
        { title: "No Lifecycle Memory", desc: "Most products do not understand where users are in their development journey." },
        { title: "Retention Breakdowns", desc: "Without guided progression, behavior resets and users cycle in and out." },
        { title: "Data Without Intelligence", desc: "User actions are collected but rarely transformed into compounding product insight." },
      ],
      fragmentation: "One user journey. Multiple disconnected tools. No operating layer.",
    },
    market: {
      label: "Why Now",
      title: "The Market Is Shifting Toward",
      accent: "Integrated Intelligence Systems",
      description:
        "Retail participation is maturing, AI-assisted behavior is becoming standard, and users increasingly reject fragmented tool stacks.",
      shifts: [
        {
          title: "Participation Is Expanding",
          desc: "Retail users are entering markets with higher expectations for structured guidance.",
        },
        {
          title: "AI Is Becoming Behavioral",
          desc: "Users now expect decision support that is contextual, not static or generic.",
        },
        {
          title: "Fragmentation Fatigue Is Real",
          desc: "Standalone products are less compelling than cohesive user systems.",
        },
        {
          title: "Convergence Is Underway",
          desc: "Education, signals, analytics, and retention are becoming one product category.",
        },
      ],
    },
    thesis: {
      label: "The Cylendra Thesis",
      title: "From Isolated Tools to",
      accent: "Lifecycle Infrastructure",
      description:
        "Defensibility now comes from orchestrating behavior across the full lifecycle, not from feature depth in a single screen.",
      pillars: [
        {
          from: "Isolated Tools",
          to: "Integrated Systems",
          desc: "Systems create switching costs, richer data loops, and higher strategic control.",
        },
        {
          from: "Single Product Revenue",
          to: "Lifecycle Monetization",
          desc: "Each layer contributes to retention, cross-sell, and recurring revenue quality.",
        },
        {
          from: "Random User Behavior",
          to: "Guided Progression",
          desc: "Behavioral design compounds value by moving users through clear stages.",
        },
      ],
    },
  },
  ar: {
    nav: {
      links: [
        { label: "المنظومة", href: "#ecosystem" },
        { label: "المنتجات", href: "#products" },
        { label: "لماذا Cylendra", href: "#why-cylendra" },
        { label: "التقنية", href: "#technology" },
        { label: "خارطة الطريق", href: "#roadmap" },
        { label: "المستثمرون", href: "#investors" },
      ],
      cta: "طلب الوصول للمستثمرين",
      secondaryCta: "عرض الأطروحة الاستثمارية",
      language: "EN",
    },
    hero: {
      label: "Cylendra Labs",
      titleBefore: "نبني",
      titleAccent: "نظام التشغيل",
      titleAfter: "لمسار التداول",
      description:
        "منظومة منتجات أصلية مدعومة بالذكاء الاصطناعي ومهيأة استثماريًا، مبنية كطبقات مترابطة تغطي التعلم والتفاعل وذكاء القرار واستبقاء المستخدم.",
      credibility:
        "هيكل مترابط قائم فعليًا، مصمم لإدارة دورة المستخدم بالكامل، وجاهز للتوسع بتنفيذ منضبط.",
      primaryCta: "استكشاف المنظومة",
      secondaryCta: "استكشاف الجولة",
      trust: ["مصنع AI SaaS", "منظومة مترابطة", "بنية المستثمرين جاهزة"],
    },
    problem: {
      label: "المشكلة",
      title: "تداول التجزئة ما زال",
      accent: "مفككًا تشغيليًا",
      description:
        "المشكلة ليست نقص الأدوات، بل غياب البيئة الموحّدة: سير عمل متقطع، توجيه سلوكي ضعيف، وغياب ذاكرة لدورة المستخدم.",
      cards: [
        { title: "تعلم متشظٍ", desc: "المعرفة موزعة بين قنوات متعددة بدون مسار تقدم منظم." },
        { title: "قرارات غير مترابطة", desc: "الإشارات والتحليل والتنفيذ تعمل في أنظمة منفصلة بلا استمرارية." },
        { title: "غياب التوجيه السلوكي", desc: "المستخدم مطالب بإدارة الانضباط والمخاطر وحده دون حلقات دعم." },
        { title: "لا توجد ذاكرة دورة", desc: "معظم المنتجات لا تعرف موقع المستخدم في رحلته التطويرية." },
        { title: "تعثر الاستبقاء", desc: "بدون مسار تقدم واضح، يتكرر الانقطاع والعودة دون تراكم حقيقي." },
        { title: "بيانات بلا ذكاء", desc: "تُجمع السلوكيات لكن نادرًا ما تتحول إلى معرفة تشغيلية تراكمية." },
      ],
      fragmentation: "رحلة مستخدم واحدة، أدوات متفرقة، وغياب طبقة تشغيل موحّدة.",
    },
    market: {
      label: "لماذا الآن",
      title: "السوق يتجه نحو",
      accent: "الأنظمة الذكية المتكاملة",
      description:
        "مشاركة التجزئة تتطور، والسلوك المدعوم بالذكاء الاصطناعي يتوسع، والطلب يزداد على حلول مترابطة بدل الأدوات المنعزلة.",
      shifts: [
        {
          title: "اتساع قاعدة المشاركة",
          desc: "المستخدمون الجدد يدخلون السوق بتوقعات أعلى للتوجيه المنهجي.",
        },
        {
          title: "الذكاء الاصطناعي أصبح سلوكيًا",
          desc: "المستخدم يتوقع دعم قرار سياقيًا وليس توصيات ثابتة.",
        },
        {
          title: "إرهاق من التفكك",
          desc: "الأدوات المنفصلة تفقد جاذبيتها أمام تجربة متكاملة.",
        },
        {
          title: "تقارب الفئات",
          desc: "التعلم والإشارات والتحليل والاستبقاء تتحول إلى فئة منتج واحدة.",
        },
      ],
    },
    thesis: {
      label: "أطروحة Cylendra",
      title: "من الأدوات المنفصلة إلى",
      accent: "بنية دورة الحياة",
      description:
        "الميزة الدفاعية اليوم لا تأتي من ميزة منفردة، بل من إدارة السلوك عبر دورة المستخدم كاملة.",
      pillars: [
        {
          from: "أدوات منفصلة",
          to: "أنظمة متكاملة",
          desc: "الأنظمة تصنع كلفة انتقال أعلى وحلقات بيانات أعمق وقدرة تحكم استراتيجية.",
        },
        {
          from: "إيراد منتج واحد",
          to: "تحقيق دخل عبر دورة كاملة",
          desc: "كل طبقة تزيد الاستبقاء والتحويل المتقاطع وجودة الإيراد المتكرر.",
        },
        {
          from: "سلوك عشوائي",
          to: "تقدم موجّه",
          desc: "التصميم السلوكي يراكم القيمة عبر نقل المستخدم بين مراحل واضحة.",
        },
      ],
    },
  },
} as const;

export type SiteContent = (typeof siteContent)["en"];
