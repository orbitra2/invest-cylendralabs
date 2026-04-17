import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const engines = [
  { title: "Telegram-Native Distribution", desc: "Meet users where they already live. Zero-friction onboarding through the world's fastest-growing messaging platform." },
  { title: "Gamified Progression", desc: "Points, levels, achievements, and unlockable content turn passive users into active participants." },
  { title: "Referral Loops", desc: "Built-in viral mechanics where every satisfied user becomes an acquisition channel." },
  { title: "Community-Driven Growth", desc: "User-generated content, shared strategies, and social proof create organic momentum." },
  { title: "Lifecycle Flywheel", desc: "Each stage feeds the next—learning creates engagement, engagement drives decisions, decisions build trust, trust drives referrals." },
];

const GrowthSection = () => {
  const { locale } = useLanguage();
  const localizedEngines =
    locale === "ar"
      ? [
          { title: "توزيع Telegram-Native", desc: "الوصول للمستخدمين في بيئتهم الأساسية مع أقل احتكاك في الانضمام." },
          { title: "تقدم مُحفّز بالألعاب", desc: "النقاط والمستويات والإنجازات تحوّل المستخدم من متابع إلى مشارك فعّال." },
          { title: "حلقات إحالة", desc: "آليات نمو مدمجة تجعل كل مستخدم راضٍ قناة اكتساب إضافية." },
          { title: "نمو مدفوع بالمجتمع", desc: "المحتوى والمشاركة الاجتماعية يبنيان زخمًا عضويًا مستمرًا." },
          { title: "عجلة دورة حياة", desc: "التعلم يقود للتفاعل، والتفاعل يحسن القرار، والقرار يعزز الثقة ثم الإحالة." },
        ]
      : engines;
  return (
  <section className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <SectionLabel label={locale === "ar" ? "محرك النمو" : "Growth Engine"} />
        <h2 className="heading-lg mb-6">
          {locale === "ar" ? "مصمم لـ" : "Built to "}<span className="text-gradient-gold">{locale === "ar" ? "النمو التراكمي" : "Compound"}</span>
        </h2>
        <p className="body-lg text-muted-foreground max-w-3xl mb-16">
          {locale === "ar"
            ? "Telegram ليس قناة فقط، بل سطح اكتساب وتفاعل. المجتمع والإحالات جزء بنيوي من ميكانيكا النمو."
            : "Telegram is not only a channel; it is an acquisition and engagement surface with embedded referral and community loops."}
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {localizedEngines.map((e, i) => (
          <ScrollReveal key={e.title} delay={i * 0.08}>
            <div className="premium-card h-full">
              <div className="text-primary text-2xl font-bold font-display mb-3">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="text-base font-semibold text-foreground mb-2">{e.title}</h3>
              <p className="text-sm text-muted-foreground">{e.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.2}>
        <div className="premium-card mt-8">
          <h3 className="text-lg font-semibold mb-2">{locale === "ar" ? "لماذا النمو هنا أكثر كفاءة" : "Why growth can be more efficient"}</h3>
          <p className="text-sm text-muted-foreground">
            {locale === "ar"
              ? "الترابط بين التعلم والتفاعل والقرار والتحويل يقلل الاعتماد على اكتساب مدفوع مستمر مقارنة بأدوات التداول المنفصلة."
              : "Connected lifecycle loops can reduce paid-dependency over time versus standalone tools that restart acquisition each cycle."}
          </p>
        </div>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default GrowthSection;
