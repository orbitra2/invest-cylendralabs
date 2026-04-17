import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const ProblemSection = () => {
  const { content, isRTL } = useLanguage();
  const problems = content.problem.cards;

  return (
  <section className="section-padding bg-gradient-section relative">
    <div className="container-narrow">
      <ScrollReveal>
        <SectionLabel label={content.problem.label} />
        <h2 className="heading-lg mb-6">
          {content.problem.title} <span className="text-gradient-gold">{content.problem.accent}</span>
        </h2>
        <p className="body-lg text-muted-foreground max-w-3xl mb-8">
          {content.problem.description}
        </p>
        <div className="glass-card-gold p-4 mb-16 text-sm text-muted-foreground">{content.problem.fragmentation}</div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {problems.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.08}>
            <div className={`premium-card h-full ${isRTL ? "text-right" : ""}`}>
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                <span className="text-destructive text-lg font-bold">✕</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
  );
};

export default ProblemSection;
