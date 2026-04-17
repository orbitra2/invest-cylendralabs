import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import TiltCard from "./TiltCard";
import imgCyleLearn from "../assets/product-cyle-learn.jpg";
import imgCryptoPulse from "../assets/product-crypto-pulse.jpg";
import imgOrbitraAI from "../assets/product-orbitra-ai.jpg";
import imgPortal from "../assets/product-portal.jpg";
import imgCalculator from "../assets/product-calculator.jpg";
import imgCyleeToken from "../assets/product-cylee-token.jpg";
import { useLanguage } from "@/i18n/LanguageProvider";

const products = [
  {
    name: "Cyle Learn",
    tagline: "Where the journey begins",
    role: "Educational entry layer",
    userValue: "Gamified, Telegram-native learning that transforms curious beginners into informed participants—without overwhelm.",
    bizValue: "Lowest-cost acquisition channel. Feeds qualified, educated users into the ecosystem.",
    image: imgCyleLearn,
  },
  {
    name: "Crypto Pulse",
    tagline: "Stay connected to every market move",
    role: "Real-time engagement layer",
    userValue: "Instant signals, market alerts, and curated insights delivered where users already live—keeping them in the loop 24/7.",
    bizValue: "Daily active engagement engine. Drives habit formation and reduces churn through constant touchpoints.",
    image: imgCryptoPulse,
  },
  {
    name: "Orbitra AI",
    tagline: "Intelligence that powers decisions",
    role: "Core AI engine & flagship SaaS",
    userValue: "AI-driven analysis, strategy suggestions, and decision-support tools that give traders a genuine edge.",
    bizValue: "Primary revenue engine via tiered subscriptions. Highest willingness-to-pay product in the stack.",
    image: imgOrbitraAI,
    featured: true,
  },
  {
    name: "Cylendra Portal",
    tagline: "Your identity across the ecosystem",
    role: "Central hub & identity layer",
    userValue: "One account, unified subscriptions, points history, and seamless access to every Cylendra product.",
    bizValue: "Ecosystem lock-in through unified identity. Enables cross-product upsell and behavioral analytics.",
    image: imgPortal,
  },
  {
    name: "Cylendra Calculator",
    tagline: "Trade smarter, not harder",
    role: "Risk & decision support tool",
    userValue: "Professional-grade position sizing, risk assessment, and scenario modeling—available to every tier.",
    bizValue: "Trust-building utility. Converts free users by demonstrating tangible value before upgrade.",
    image: imgCalculator,
  },
  {
    name: "Cylee Token",
    tagline: "Aligning incentives across the ecosystem",
    role: "Future economic layer",
    userValue: "Earn, stake, and spend within the ecosystem—creating real economic participation beyond subscriptions.",
    bizValue: "Unlocks new monetization, incentive alignment, and community-governed expansion capabilities.",
    image: imgCyleeToken,
    future: true,
  },
];

const ProductShowcase = () => {
  const { locale, isRTL } = useLanguage();
  const localizedProducts = locale === "ar"
    ? products.map((p) => ({
        ...p,
        tagline:
          p.name === "Cyle Learn"
            ? "بداية الرحلة"
            : p.name === "Crypto Pulse"
              ? "ابق على اتصال بحركة السوق"
              : p.name === "Orbitra AI"
                ? "ذكاء يدعم القرار"
                : p.name === "Cylendra Portal"
                  ? "هويتك عبر المنظومة"
                  : p.name === "Cylendra Calculator"
                    ? "تداول بذكاء أكبر"
                    : "مواءمة الحوافز عبر المنظومة",
        role:
          p.name === "Cyle Learn"
            ? "طبقة الدخول التعليمية"
            : p.name === "Crypto Pulse"
              ? "طبقة التفاعل اللحظي"
              : p.name === "Orbitra AI"
                ? "المحرك الأساسي للذكاء الاصطناعي"
                : p.name === "Cylendra Portal"
                  ? "طبقة الهوية والمركز"
                  : p.name === "Cylendra Calculator"
                    ? "طبقة المخاطر ودعم القرار"
                    : "طبقة اقتصادية مستقبلية",
        userValue:
          p.name === "Cyle Learn"
            ? "تعلم تفاعلي مدمج مع Telegram يحوّل المبتدئ إلى مستخدم أكثر وعيًا دون تعقيد."
            : p.name === "Crypto Pulse"
              ? "إشارات وتنبيهات سوقية فورية تبقي المستخدم في قلب الحركة اليومية للسوق."
              : p.name === "Orbitra AI"
                ? "تحليلات واقتراحات مدعومة بالذكاء الاصطناعي تدعم القرار بثقة أعلى."
                : p.name === "Cylendra Portal"
                  ? "حساب موحد وسجل اشتراكات ونقاط وتقدّم عبر كل منتجات Cylendra."
                  : p.name === "Cylendra Calculator"
                    ? "أدوات احترافية لحساب المخاطر وحجم الصفقة وسيناريوهات القرار."
                    : "طبقة مستقبلية لتفعيل الحوافز والمشاركة داخل المنظومة.",
        bizValue:
          p.name === "Cyle Learn"
            ? "قناة اكتساب منخفضة التكلفة تغذي المنظومة بمستخدمين مؤهلين."
            : p.name === "Crypto Pulse"
              ? "محرك تفاعل يومي يرفع الاعتياد ويحد من التسرب."
              : p.name === "Orbitra AI"
                ? "محرك الإيراد الرئيسي عبر اشتراكات متدرجة عالية القيمة."
                : p.name === "Cylendra Portal"
                  ? "يعزز الترابط داخل المنظومة ويفتح التحويل المتقاطع بين المنتجات."
                  : p.name === "Cylendra Calculator"
                    ? "يبني الثقة مبكرًا ويساعد على تحويل المستخدم من مجاني إلى مدفوع."
                    : "يفتح أسطح تحقيق دخل إضافية وحوافز اقتصادية مستقبلية.",
      }))
    : products;
  const cta = locale === "ar"
    ? {
        label: "مجموعة المنتجات",
        title: "ستة منتجات،",
        accent: "محرك واحد مترابط",
        desc: "هذا القسم يوضح منطق المنتج التجاري: قيمة المستخدم، قيمة الإيراد، والمرحلة التنفيذية لكل منتج.",
        biz: "القيمة التجارية:",
        status: "الحالة:",
        statusMap: { Core: "أساسي", Live: "قائم", Development: "قيد التطوير", Future: "مستقبلي" },
      }
    : {
        label: "Product Suite",
        title: "Six Products.",
        accent: "One Connected Engine",
        desc: "This is product-to-business logic: user value, commercial role, and execution stage for each layer.",
        biz: "Business value:",
        status: "Status:",
        statusMap: { Core: "Core", Live: "Live", Development: "In Development", Future: "Future" },
      };

  const stagedProducts = localizedProducts.map((p) => ({
    ...p,
    status: p.featured ? cta.statusMap.Core : p.future ? cta.statusMap.Future : p.name === "Cylendra Portal" ? cta.statusMap.Live : cta.statusMap.Development,
  }));

  return (
  <section id="products" className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <SectionLabel label={cta.label} />
        <h2 className="heading-lg mb-6">
          {cta.title} <span className="text-gradient-gold">{cta.accent}</span>.
        </h2>
        <p className="body-lg text-muted-foreground max-w-3xl mb-16">
          {cta.desc}
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {stagedProducts.map((p, i) => (
          <ScrollReveal key={p.name} delay={i * 0.08}>
            <TiltCard className={`premium-card h-full overflow-hidden ${p.featured ? "border-gold-strong glow-gold" : ""} ${isRTL ? "text-right" : ""}`}>
              {/* Product image */}
              <div className="relative h-40 -mx-6 -mt-6 mb-5 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                {p.featured && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/20 text-primary backdrop-blur-sm">
                    {locale === "ar" ? "المنتج المحوري" : "Flagship"}
                  </span>
                )}
                {p.future && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-muted text-muted-foreground backdrop-blur-sm">
                    {locale === "ar" ? "مستقبلي" : "Future"}
                  </span>
                )}
              </div>

              <div className="mb-2">
                <h3 className="text-lg font-semibold text-foreground font-display">{p.name}</h3>
                <p className="text-sm text-primary italic">{p.tagline}</p>
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{p.role}</p>
              <p className="text-xs text-muted-foreground mb-2">{cta.status} <span className="text-primary font-medium">{p.status}</span></p>
              <p className="text-sm text-muted-foreground mb-3">{p.userValue}</p>
              <div className="border-t border-border pt-3 mt-auto">
                <p className="text-xs text-muted-foreground"><span className="text-primary font-medium">{cta.biz}</span> {p.bizValue}</p>
              </div>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.3}>
        <TiltCard className="mt-12 glass-card-gold p-8 text-center" maxTilt={4}>
          <h3 className="heading-md mb-3">{locale === "ar" ? "ما بعد المنظومة الأساسية" : "Beyond the Core Ecosystem"}</h3>
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            {locale === "ar"
              ? "الهيكل المعياري في Cylendra يسمح بإطلاق طبقات جديدة دون إعادة بناء الأساس: Marketplace، White-label، وتكاملات توسع إضافية."
              : "Cylendra's modular stack enables adjacent launches without rebuilding the core: marketplace, white-label surfaces, and additional expansion layers."}
          </p>
          <p className="text-sm text-primary mt-4 font-medium">{locale === "ar" ? "هذه ليست أداة واحدة، بل منظومة AI SaaS متكاملة." : "This is not a single product. It is a connected AI SaaS factory."}</p>
        </TiltCard>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default ProductShowcase;
