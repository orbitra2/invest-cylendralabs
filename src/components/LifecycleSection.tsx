import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";

const stages = [
  { step: "01", name: "Learn", desc: "Users discover trading fundamentals through gamified, bite-sized education.", product: "Cyle Learn" },
  { step: "02", name: "Engage", desc: "Real-time signals and community interaction build daily habits and market awareness.", product: "Crypto Pulse" },
  { step: "03", name: "Decide", desc: "AI-powered analytics and risk tools transform raw data into confident decisions.", product: "Orbitra AI + Calculator" },
  { step: "04", name: "Execute", desc: "Users act on validated signals and strategies with quantified risk parameters.", product: "Orbitra AI" },
  { step: "05", name: "Retain", desc: "Points, achievements, and progressive unlocks keep users invested in their growth.", product: "Cylendra Portal" },
  { step: "06", name: "Refer", desc: "Satisfied users invite others, creating organic acquisition loops that compound over time.", product: "Ecosystem" },
];

const LifecycleSection = () => {
  const { locale } = useLanguage();
  const localizedStages =
    locale === "ar"
      ? [
          { step: "01", name: "التعلّم", desc: "يكتسب المستخدم أساسيات التداول عبر تعليم تفاعلي مبسط ومجزأ.", product: "Cyle Learn" },
          { step: "02", name: "التفاعل", desc: "الإشارات اللحظية وتفاعل المجتمع يبنيان حضورًا يوميًا ووعيًا بالسوق.", product: "Crypto Pulse" },
          { step: "03", name: "القرار", desc: "التحليل المدعوم بالذكاء الاصطناعي وأدوات المخاطر يحولان البيانات إلى قرارات أوضح.", product: "Orbitra AI + Calculator" },
          { step: "04", name: "التنفيذ", desc: "ينفّذ المستخدم بناءً على إشارات مدروسة ومعايير مخاطر محسوبة.", product: "Orbitra AI" },
          { step: "05", name: "الاستبقاء", desc: "النقاط والإنجازات ومسارات التقدم تبقي المستخدم داخل المنظومة.", product: "Cylendra Portal" },
          { step: "06", name: "الإحالة", desc: "المستخدم الراضي يجلب مستخدمين جدد ضمن حلقات اكتساب عضوية متراكمة.", product: "Ecosystem" },
        ]
      : stages;
  return (
  <section className="section-padding relative">
    <div className="absolute inset-0 bg-gradient-radial-blue opacity-20" />
    <div className="container-narrow relative z-10">
      <ScrollReveal>
        <div className="text-center mb-16">
          <SectionLabel label={locale === "ar" ? "دورة المستخدم" : "User Lifecycle"} />
          <h2 className="heading-lg mb-6">
            {locale === "ar" ? "رحلة " : "A "}<span className="text-gradient-gold">{locale === "ar" ? "متكاملة" : "Complete Journey"}</span>{locale === "ar" ? " وليست ميزة منفردة" : ", Not a Single Feature"}
          </h2>
          <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
            {locale === "ar"
              ? "المنظومة تعمل كعجلة تجارية: كل مرحلة تدعم التالية وتحوّل النشاط إلى استبقاء وتحويل وإيراد متكرر."
              : "Cylendra is built as a commercial flywheel where each stage feeds the next and compounds retention, conversion, and recurring revenue."}
          </p>
        </div>
      </ScrollReveal>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

        <div className="space-y-8">
          {localizedStages.map((s, i) => (
            <ScrollReveal key={s.step} delay={i * 0.1}>
              <div className={`flex flex-col md:flex-row items-start md:items-center gap-6 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className={`flex-1 ${i % 2 === 1 ? "md:text-right" : ""}`}>
                  <motion.div whileHover={{ scale: 1.02 }} className="premium-card">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl font-bold text-primary font-display">{s.step}</span>
                      <h3 className="text-xl font-semibold text-foreground font-display">{s.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{s.desc}</p>
                    <span className="text-xs text-primary font-medium">
                      {locale === "ar" ? `مدعوم عبر ${s.product}` : `Powered by ${s.product}`}
                    </span>
                  </motion.div>
                </div>
                <div className="hidden md:flex w-3 h-3 rounded-full bg-primary shrink-0 relative z-10 glow-gold" />
                <div className="flex-1 hidden md:block" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
      <ScrollReveal delay={0.2}>
        <div className="glass-card-gold p-6 mt-10">
          <h3 className="text-lg font-semibold mb-2">{locale === "ar" ? "لماذا هذه الدورة مهمة تجاريًا" : "Why this lifecycle matters commercially"}</h3>
          <p className="text-sm text-muted-foreground">
            {locale === "ar"
              ? "هذا التصميم يزيد احتمال الاستبقاء، يرفع فرص التحويل المتقاطع، ويحسن كفاءة النمو مقارنة بالأدوات المنفصلة."
              : "This structure improves retention quality, supports lower CAC potential over time, and expands LTV through cross-product progression."}
          </p>
        </div>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default LifecycleSection;
