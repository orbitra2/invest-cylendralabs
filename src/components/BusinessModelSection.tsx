import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const revenue = [
  { source: "Orbitra AI Subscriptions", status: "Active", desc: "Tiered SaaS plans from basic analytics to full AI-powered decision support." },
  { source: "Premium Features", status: "Active", desc: "Advanced tools, priority signals, and enhanced risk management unlocked via upgrade." },
  { source: "Strategy Marketplace", status: "Planned", desc: "Third-party and curated strategies monetized through a commission-based marketplace." },
  { source: "White-Label Solutions", status: "Planned", desc: "Licensing the Cylendra engine to funds, communities, and institutional clients." },
  { source: "Token Utility Layer", status: "Future", desc: "Internal economic incentives, governance, and premium access through Cylee Token." },
];

const BusinessModelSection = () => {
  const { locale } = useLanguage();
  const localizedRevenue =
    locale === "ar"
      ? [
          { source: "اشتراكات Orbitra AI", status: "نشط", desc: "خطط SaaS متدرجة من تحليلات أساسية إلى دعم قرار متقدم بالذكاء الاصطناعي." },
          { source: "المزايا المتقدمة", status: "نشط", desc: "أدوات متقدمة وإشارات ذات أولوية وإدارة مخاطر معززة عبر الترقية." },
          { source: "Marketplace للاستراتيجيات", status: "مخطط", desc: "استراتيجيات من أطراف ثالثة ومنسقة داخليًا بنموذج عمولات." },
          { source: "حلول White-Label", status: "مخطط", desc: "ترخيص محرك Cylendra لصناديق ومجتمعات وجهات مؤسسية." },
          { source: "طبقة فائدة التوكن", status: "مستقبلي", desc: "حوافز اقتصادية داخلية وحوكمة ووصول مميز عبر Cylee Token." },
        ]
      : revenue;
  return (
  <section className="section-padding relative">
    <div className="container-narrow">
      <ScrollReveal>
        <SectionLabel label={locale === "ar" ? "نموذج العمل" : "Business Model"} />
        <h2 className="heading-lg mb-6">
          {locale === "ar" ? "إيراد متكرر و" : "Recurring Revenue, "}<span className="text-gradient-gold">{locale === "ar" ? "أسطح دخل متعددة" : "Multiple Surfaces"}</span>
        </h2>
        <p className="body-lg text-muted-foreground max-w-3xl mb-16">
          {locale === "ar"
            ? "المحرك الأساسي هو اشتراكات Orbitra AI، مع توسع تدريجي في طبقات تحقيق الدخل عبر المنظومة."
            : "Orbitra AI subscriptions are the primary engine, with secondary and future monetization surfaces layered across the ecosystem."}
        </p>
      </ScrollReveal>

      <div className="space-y-4">
        {localizedRevenue.map((r, i) => (
          <ScrollReveal key={r.source} delay={i * 0.08}>
            <div className="premium-card flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-3 sm:w-64 shrink-0">
                <div className={`w-2 h-2 rounded-full ${r.status === "Active" || r.status === "نشط" ? "bg-green-500" : r.status === "Planned" || r.status === "مخطط" ? "bg-primary" : "bg-muted-foreground"}`} />
                <h3 className="text-base font-semibold text-foreground">{r.source}</h3>
              </div>
              <span className={`text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full shrink-0 ${
                r.status === "Active" || r.status === "نشط" ? "bg-green-500/10 text-green-400" : r.status === "Planned" || r.status === "مخطط" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
              }`}>{r.status}</span>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.2}>
        <div className="glass-card-gold p-6 mt-8">
          <h3 className="text-lg font-semibold mb-2">{locale === "ar" ? "لماذا هذا النموذج قابل للتوسع" : "Why this model scales"}</h3>
          <p className="text-sm text-muted-foreground">
            {locale === "ar"
              ? "يرتكز على دخل اشتراكي متكرر، وتحويل متقاطع بين المنتجات، وارتباط وثيق بين الاستبقاء وتحقيق الدخل."
              : "It combines recurring subscription revenue, cross-product conversion, retention-linked monetization, and multi-layer expansion over time."}
          </p>
        </div>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default BusinessModelSection;
