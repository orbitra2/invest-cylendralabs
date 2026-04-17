import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const advantages = [
  { title: "End-to-End Integration", desc: "No competitor owns the full journey from education to execution to retention. Cylendra does.", icon: "🔗" },
  { title: "Behavioral Design", desc: "Every interaction is engineered to guide users toward the next stage—reducing friction and increasing progression.", icon: "🧬" },
  { title: "Lower CAC", desc: "Telegram-native distribution, gamified referrals, and community loops drive acquisition at a fraction of paid-channel costs.", icon: "📉" },
  { title: "Higher LTV", desc: "Ecosystem products naturally upsell. A user who starts free in Cyle Learn becomes an Orbitra subscriber within weeks.", icon: "📈" },
  { title: "Data Moat", desc: "Unified user data across six products creates intelligence no single-tool competitor can replicate.", icon: "🛡" },
  { title: "Network Effects", desc: "More users improve signals, strategies, and community quality—making the ecosystem more valuable with every participant.", icon: "🌐" },
  { title: "Switching Costs", desc: "Unified identity, points, history, and subscriptions make leaving the ecosystem an expensive decision.", icon: "🔒" },
  { title: "Ecosystem Monetization", desc: "Multiple revenue surfaces per user: subscriptions, premium features, marketplace, white-label, and future token utility.", icon: "💎" },
];

const WhyCylendraSection = () => {
  const { locale, isRTL } = useLanguage();
  const localizedAdvantages =
    locale === "ar"
      ? [
          { title: "تكامل من البداية للنهاية", desc: "القيمة تأتي من امتلاك الرحلة كاملة من التعلم إلى القرار والاستبقاء.", icon: "🔗" },
          { title: "تصميم سلوكي", desc: "كل تفاعل مصمم لدفع المستخدم إلى المرحلة التالية بأقل احتكاك.", icon: "🧬" },
          { title: "كفاءة اكتساب أعلى", desc: "قنوات التوزيع والمجتمع والإحالات تقلل الاعتماد على اكتساب مدفوع مكلف.", icon: "📉" },
          { title: "LTV أقوى", desc: "المنظومة تدعم التحويل المتقاطع ورفع قيمة المستخدم عبر الزمن.", icon: "📈" },
          { title: "ميزة بيانات", desc: "الهوية الموحدة تمنح رؤية سلوكية لا توفرها الأدوات المنفصلة.", icon: "🛡" },
          { title: "تأثيرات شبكة", desc: "كل مستخدم إضافي يعزز جودة الإشارات والتجربة وقيمة المجتمع.", icon: "🌐" },
          { title: "تكلفة انتقال مرتفعة", desc: "الترابط بين الهوية والتقدم والاشتراك يجعل الخروج أقل جاذبية.", icon: "🔒" },
          { title: "Monetization متعدد الطبقات", desc: "اشتراكات + مزايا + Marketplace + توسع مستقبلي ضمن هيكل واحد.", icon: "💎" },
        ]
      : advantages;
  return (
  <section id="why-cylendra" className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <SectionLabel label={locale === "ar" ? "الخندق التنافسي" : "Competitive Moat"} />
        <h2 className="heading-lg mb-6">
          {locale === "ar" ? "لماذا هذا النموذج " : "Why This Model "}<span className="text-gradient-gold">{locale === "ar" ? "يصعب نسخه" : "Wins"}</span>
        </h2>
        <p className="body-lg text-muted-foreground max-w-3xl mb-16">
          {locale === "ar"
            ? "الميزة الدفاعية في Cylendra ليست في ميزة منفردة، بل في تكامل الطبقات والتصميم السلوكي وتراكم البيانات عبر المنظومة."
            : "Defensibility comes from system architecture: integration, behavioral design, compounding data, and lifecycle monetization leverage."}
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {localizedAdvantages.map((a, i) => (
          <ScrollReveal key={a.title} delay={i * 0.06}>
            <div className={`premium-card h-full text-center ${isRTL ? "text-right" : ""}`}>
              <span className="text-2xl mb-3 block">{a.icon}</span>
              <h3 className="text-sm font-semibold text-foreground mb-2">{a.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
  );
};

export default WhyCylendraSection;
