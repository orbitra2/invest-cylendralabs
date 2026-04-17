import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const FounderSection = () => {
  const { locale, isRTL } = useLanguage();
  return (
  <section className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <div className="text-center mb-12">
          <SectionLabel label={locale === "ar" ? "القيادة" : "Leadership"} />
          <h2 className="heading-lg mb-6">
            {locale === "ar" ? "رؤية تقود إلى " : "Vision Meets "}<span className="text-gradient-gold">{locale === "ar" ? "تنفيذ" : "Execution"}</span>
          </h2>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="glass-card-gold p-8 md:p-12 max-w-3xl mx-auto">
          <div className={`text-center mb-8 ${isRTL ? "text-right" : ""}`}>
            <div className="w-20 h-20 rounded-full bg-surface-elevated border border-gold/20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-bold text-primary font-display">C</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground font-display">{locale === "ar" ? "[اسم المؤسس] — المؤسس والرئيس التنفيذي" : "[Founder Name] — Founder & CEO"}</h3>
            <p className="text-sm text-primary mt-1">Cylendra Labs</p>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              {locale === "ar"
                ? "انبثقت Cylendra من فهم عملي لثغرات سوق التداول، وتمت صياغتها كرؤية بنيوية تجمع بين تصميم المنتج، هندسة الأنظمة، والانضباط التنفيذي."
                : "Cylendra emerged from direct market observation and was shaped as a system-level response, not a brand-first narrative."}
            </p>
            <p>
              {locale === "ar"
                ? "منهج المؤسس يركز على بناء منظومة مترابطة: منتجات مفيدة فعليًا، تكامل سلوكي متدرج، وتوجيه استراتيجي طويل المدى نحو بنية فئوية."
                : "The founder approach combines execution discipline, product integration, and long-horizon system thinking aimed at category infrastructure."}
            </p>
          </div>

          <div className="glass-card p-5 mt-6">
            <h4 className="text-sm font-semibold text-foreground mb-2">{locale === "ar" ? "Execution Mindset" : "Execution Mindset"}</h4>
            <p className="text-xs text-muted-foreground">
              {locale === "ar"
                ? "ليس مجرد تصور مستقبلي؛ بل بناء تدريجي مدعوم بقرارات منتج واضحة، وربط طبقات المنظومة، والالتزام بالتنفيذ المتسق."
                : "Not vision-only. Structured execution with clear product sequencing, integration choices, and persistent delivery focus."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {[
              { label: "Product Vision", icon: "🎯" },
              { label: "System Thinking", icon: "🧩" },
              { label: "AI Expertise", icon: "🤖" },
              { label: "Execution Focus", icon: "⚡" },
            ].map((trait) => (
              <div key={trait.label} className="text-center">
                <span className="text-xl block mb-1">{trait.icon}</span>
                <span className="text-xs text-muted-foreground">{trait.label}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
  );
};

export default FounderSection;
