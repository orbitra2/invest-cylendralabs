import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useCountUp } from "../hooks/useCountUp";
import { useLanguage } from "@/i18n/LanguageProvider";

const tiers = [
  { tier: "Tier 1", cap: "$2M Valuation Cap", discount: "40% Discount", note: "Earliest believers. Maximum upside." },
  { tier: "Tier 2", cap: "$2.5M Valuation Cap", discount: "25% Discount", note: "Strong positioning with meaningful discount." },
  { tier: "Tier 3", cap: "$3M Valuation Cap", discount: "15–20% Discount", note: "Final window before standard terms." },
];

const useOfFunds = [
  { area: "Product Development", pct: 40 },
  { area: "AI & Data Infrastructure", pct: 25 },
  { area: "Growth & Acquisition", pct: 20 },
  { area: "Operations & Legal", pct: 15 },
];

const FundItem = ({ area, pct }: { area: string; pct: number }) => {
  const { ref, display } = useCountUp({ end: pct, suffix: "%", duration: 1800 });
  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-bold text-primary font-display">{display}</div>
      <p className="text-xs text-muted-foreground mt-1">{area}</p>
    </div>
  );
};

const InvestorSection = () => {
  const { locale, isRTL } = useLanguage();
  const localizedTiers =
    locale === "ar"
      ? [
          { tier: "الشريحة 1", cap: "سقف تقييم $2M", discount: "خصم 40%", note: "أفضلية مبكرة للمستثمرين الأوائل." },
          { tier: "الشريحة 2", cap: "سقف تقييم $2.5M", discount: "خصم 25%", note: "شروط قوية مع توازن مخاطرة/قيمة." },
          { tier: "الشريحة 3", cap: "سقف تقييم $3M", discount: "خصم 15–20%", note: "النافذة الأخيرة قبل الشروط القياسية." },
        ]
      : tiers;
  const localizedFunds =
    locale === "ar"
      ? [
          { area: "تطوير المنتج", pct: 40 },
          { area: "بنية AI والبيانات", pct: 25 },
          { area: "النمو والاكتساب", pct: 20 },
          { area: "العمليات والجوانب القانونية", pct: 15 },
        ]
      : useOfFunds;
  return (
  <section id="investors" className="section-padding relative">
    <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
    <div className="container-narrow relative z-10">
      <ScrollReveal>
        <div className="text-center mb-16">
          <SectionLabel label={locale === "ar" ? "فرصة الجولة" : "Investment Opportunity"} />
          <h2 className="heading-lg mb-6">
            {locale === "ar" ? "جولة " : "Foundation-to-Growth "}<span className="text-gradient-gold">{locale === "ar" ? "الانتقال من التأسيس إلى النمو" : "Acceleration Round"}</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
            {locale === "ar"
              ? "هذه الجولة موجهة لتسريع تطوير المنتج، توسيع تكامل المنظومة، وتعزيز جاهزية النمو عبر إطار استثماري منضبط."
              : "This round is structured to accelerate product rollout, ecosystem integration, and disciplined go-to-market execution."}
          </p>
        </div>
      </ScrollReveal>

      {/* Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
        {localizedTiers.map((t, i) => (
          <ScrollReveal key={t.tier} delay={i * 0.1}>
            <div className={`premium-card text-center ${i === 0 ? "border-gold-strong glow-gold" : ""} ${isRTL ? "text-right" : ""}`}>
              {i === 0 && <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-primary/20 text-primary mb-4 inline-block">{locale === "ar" ? "أفضل الشروط" : "Best Terms"}</span>}
              <h3 className="text-lg font-bold text-foreground font-display mb-2">{t.tier}</h3>
              <div className="text-2xl font-bold text-gradient-gold font-display mb-1">{t.discount}</div>
              <p className="text-sm text-muted-foreground mb-2">{t.cap}</p>
              <p className="text-xs text-muted-foreground">{t.note}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Use of funds */}
      <ScrollReveal>
        <div className="glass-card-gold p-8 mb-12">
          <h3 className="heading-md text-center mb-6">{locale === "ar" ? "استخدام التمويل" : "Planned Use of Funds"}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {localizedFunds.map((f) => (
              <FundItem key={f.area} area={f.area} pct={f.pct} />
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Why now */}
      <ScrollReveal>
        <div className="premium-card text-center">
          <h3 className="text-xl font-bold text-foreground font-display mb-4">{locale === "ar" ? "لماذا هذه الجولة الآن؟" : "Why this round exists"}</h3>
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto ${isRTL ? "text-right" : "text-left"}`}>
            {[
              locale === "ar" ? "الانتقال من مرحلة التأسيس إلى مرحلة النمو المنهجي" : "Transition from foundation stage to growth execution",
              locale === "ar" ? "تسريع المنتج وربط طبقات المنظومة في تشغيل واحد" : "Product acceleration and deeper ecosystem integration",
              locale === "ar" ? "تقليل المخاطر عبر بنية جاهزة ومنطق تنفيذ واضح" : "Risk reduced by structured architecture and staged rollout logic",
              locale === "ar" ? "محرك Monetization أساسي مع فرص توسع تدريجية" : "Primary monetization engine with staged expansion surfaces",
              locale === "ar" ? "بنية تواصل واستعداد مستثمرين قائمة بالفعل" : "Investor infrastructure and communication stack already in place",
              locale === "ar" ? "التمويل موجه للتنفيذ وليس للتجريب النظري" : "Capital is allocated to execution, not conceptual exploration",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-sm text-muted-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <p className="text-xs text-muted-foreground text-center mt-8 max-w-2xl mx-auto">
          {locale === "ar"
            ? "إخلاء مسؤولية: المعلومات الواردة لأغراض تعريفية فقط ولا تمثل عرضًا للبيع أو دعوة للشراء. جميع الاستثمارات تنطوي على مخاطر."
            : "Disclaimer: This information is for informational purposes only and does not constitute investment advice, solicitation, or an offer of securities. All investments involve risk."}
        </p>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default InvestorSection;
