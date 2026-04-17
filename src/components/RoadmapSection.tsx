import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const phases = [
  {
    phase: "Phase 1",
    title: "Foundation",
    period: "Current",
    items: ["Core product development", "Orbitra AI engine build-out", "Portal & identity system", "Initial user acquisition via Telegram", "Investor relations infrastructure"],
    active: true,
  },
  {
    phase: "Phase 2",
    title: "Growth",
    period: "Next 6–12 Months",
    items: ["Scale user base to 10K+ active users", "Orbitra subscription monetization", "Advanced AI model deployment", "Strategy marketplace beta", "Partnership development"],
  },
  {
    phase: "Phase 3",
    title: "Expansion",
    period: "12–24 Months",
    items: ["Multi-market expansion", "White-label solutions launch", "Institutional product tier", "Advanced analytics & reporting", "Community governance framework"],
  },
  {
    phase: "Phase 4",
    title: "Token Integration",
    period: "18–30 Months",
    items: ["Cylee Token launch", "On-chain incentive layer", "Token-gated features", "Ecosystem economic design", "Decentralized governance elements"],
  },
  {
    phase: "Phase 5",
    title: "Financial Infrastructure",
    period: "24–36 Months",
    items: ["Full financial operating system", "Cross-chain integrations", "Institutional-grade infrastructure", "Global regulatory positioning", "Category leadership"],
  },
];

const RoadmapSection = () => {
  const { locale } = useLanguage();
  const localizedPhases =
    locale === "ar"
      ? [
          {
            phase: "المرحلة 1",
            title: "التأسيس",
            period: "الحالية",
            items: ["تطوير المنتجات الأساسية", "توسيع محرك Orbitra AI", "بوابة الهوية المركزية", "اكتساب أولي عبر Telegram", "بنية جاهزية المستثمرين"],
            active: true,
          },
          {
            phase: "المرحلة 2",
            title: "النمو",
            period: "6–12 شهرًا",
            items: ["توسيع قاعدة المستخدمين النشطين", "تفعيل تحقيق الدخل عبر اشتراكات Orbitra", "نشر نماذج AI أكثر تقدمًا", "إطلاق تجريبي لـ Marketplace", "توسيع الشراكات الاستراتيجية"],
          },
          {
            phase: "المرحلة 3",
            title: "التوسع",
            period: "12–24 شهرًا",
            items: ["التوسع إلى أسواق إضافية", "إطلاق حلول White-label", "طبقة مؤسسية متقدمة", "تحليلات وتقارير أعمق", "إطار حوكمة مجتمعية"],
          },
          {
            phase: "المرحلة 4",
            title: "تكامل التوكن",
            period: "18–30 شهرًا",
            items: ["إطلاق Cylee Token", "طبقة حوافز on-chain", "خصائص مقيّدة بالتوكن", "تصميم اقتصادي للمنظومة", "عناصر حوكمة لامركزية"],
          },
          {
            phase: "المرحلة 5",
            title: "بنية مالية متقدمة",
            period: "24–36 شهرًا",
            items: ["طبقة تشغيل مالية أوسع", "تكاملات متعددة السلاسل", "بنية تحتية مؤسسية", "جاهزية تموضع تنظيمي عالمي", "تعزيز القيادة الفئوية"],
          },
        ]
      : phases;
  return (
  <section id="roadmap" className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <div className="text-center mb-16">
          <SectionLabel label={locale === "ar" ? "خارطة الطريق" : "Roadmap"} />
          <h2 className="heading-lg mb-6">
            {locale === "ar" ? "مسار واضح نحو " : "A Clear Path to "}<span className="text-gradient-gold">{locale === "ar" ? "تموضع فئوي قوي" : "Category Leadership"}</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            {locale === "ar"
              ? "كل مرحلة مصممة لتفتح قيمة تجارية وهيكلية: التأسيس ثم البرهان، ثم النمو، ثم توسيع الدخل، ثم طبقات الحوافز."
              : "Each phase has milestone logic: foundation to proof, growth to traction, expansion to monetization breadth, then incentive scaling."}
          </p>
        </div>
      </ScrollReveal>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-12">
          {localizedPhases.map((p, i) => (
            <ScrollReveal key={p.phase} delay={i * 0.1}>
              <div className={`relative flex flex-col md:flex-row items-start gap-6 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-2">
                  <div className={`w-4 h-4 rounded-full border-2 ${p.active ? "bg-primary border-primary glow-gold" : "bg-background border-border"}`} />
                </div>

                <div className="flex-1 ml-12 md:ml-0">
                  <div className={`premium-card ${p.active ? "border-gold-strong" : ""}`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">{p.phase}</span>
                      {p.active && <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary/20 text-primary">{locale === "ar" ? "الحالية" : "Current"}</span>}
                    </div>
                    <h3 className="text-xl font-bold text-foreground font-display mb-1">{p.title}</h3>
                    <p className="text-xs text-muted-foreground mb-4">{p.period}</p>
                    <ul className="space-y-2">
                      {p.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex-1 hidden md:block" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
};

export default RoadmapSection;
