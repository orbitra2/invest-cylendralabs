import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { ParallaxSection, ParallaxLayer } from "./ParallaxSection";
import { useLanguage } from "@/i18n/LanguageProvider";

const ThesisSection = () => {
  const { content, isRTL } = useLanguage();
  const pillars = content.thesis.pillars;

  return (
  <ParallaxSection
    bgSpeed={-0.15}
    bgElement={
      <>
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full blur-[140px] opacity-[0.07]" style={{ background: "hsl(40 50% 54%)" }} />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.05]" style={{ background: "hsl(213 80% 40%)" }} />
      </>
    }
    className="bg-gradient-section"
  >
    <section className="section-padding">
      <div className="container-narrow">
        <ScrollReveal>
          <SectionLabel label={content.thesis.label} />
          <h2 className="heading-lg mb-6">
            {content.thesis.title} <span className="text-gradient-gold">{content.thesis.accent}</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-3xl mb-16">
            {content.thesis.description}
          </p>
        </ScrollReveal>

        <div className="space-y-6">
          {pillars.map((p, i) => (
            <ParallaxLayer key={p.from} speed={-0.03 * (i + 1)}>
              <ScrollReveal delay={i * 0.12}>
                <div className={`premium-card flex flex-col md:flex-row md:items-center gap-6 ${isRTL ? "text-right" : ""}`}>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-sm font-medium text-muted-foreground line-through">{p.from}</span>
                    <span className="text-primary text-xl">→</span>
                    <span className="text-base font-semibold text-foreground">{p.to}</span>
                  </div>
                  <div className="md:border-l md:border-border md:pl-6">
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            </ParallaxLayer>
          ))}
        </div>
      </div>
    </section>
  </ParallaxSection>
  );
};

export default ThesisSection;
