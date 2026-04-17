import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { ParallaxSection } from "./ParallaxSection";
import { useLanguage } from "@/i18n/LanguageProvider";

const MarketShiftSection = () => {
  const { content, isRTL } = useLanguage();
  return (
  <ParallaxSection
    bgSpeed={-0.2}
    bgElement={
      <>
        <div className="absolute inset-0 bg-gradient-radial-blue opacity-30" />
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.06]" style={{ background: "hsl(213 80% 50%)" }} />
      </>
    }
  >
    <section className="section-padding">
      <div className="container-narrow relative z-10">
        <ScrollReveal>
          <SectionLabel label={content.market.label} />
          <h2 className="heading-lg mb-6">
            {content.market.title} <span className="text-gradient-gold">{content.market.accent}</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-3xl mb-16">
            {content.market.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {content.market.shifts.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.1}>
              <div className={`premium-card h-full ${isRTL ? "text-right" : ""}`}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </ParallaxSection>
  );
};

export default MarketShiftSection;
