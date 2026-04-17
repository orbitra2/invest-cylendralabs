import { motion } from "framer-motion";
import logoIcon from "@/assets/logo-icon.png";
import ParticleField from "./ParticleField";
import { useLanguage } from "@/i18n/LanguageProvider";

const HeroSection = () => {
  const { content, isRTL } = useLanguage();

  return (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Deep background */}
    <div className="absolute inset-0 bg-gradient-dark" />

    {/* Animated gradient orbs */}
    <motion.div
      animate={{
        x: [0, 60, -40, 0],
        y: [0, -50, 30, 0],
        scale: [1, 1.2, 0.9, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/3 left-1/3 w-[700px] h-[700px] rounded-full blur-[120px] opacity-[0.15]"
      style={{ background: "radial-gradient(circle, hsl(40 50% 54%), transparent 70%)" }}
    />
    <motion.div
      animate={{
        x: [0, -70, 50, 0],
        y: [0, 40, -60, 0],
        scale: [1, 0.85, 1.15, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-[100px] opacity-[0.12]"
      style={{ background: "radial-gradient(circle, hsl(213 80% 40%), transparent 70%)" }}
    />
    <motion.div
      animate={{
        x: [0, 40, -30, 0],
        y: [0, -30, 50, 0],
      }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-1/4 left-1/2 w-[500px] h-[500px] rounded-full blur-[100px] opacity-[0.08]"
      style={{ background: "radial-gradient(circle, hsl(40 60% 70%), transparent 70%)" }}
    />

    {/* Particle field */}
    <ParticleField />

    {/* Grid pattern */}
    <div className="absolute inset-0 opacity-[0.025]" style={{
      backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
      zIndex: 2,
    }} />

    {/* Vignette */}
    <div className="absolute inset-0" style={{
      background: "radial-gradient(ellipse at center, transparent 40%, hsl(var(--background)) 100%)",
      zIndex: 2,
    }} />

    <div className={`relative z-10 container-narrow pt-24 ${isRTL ? "text-right" : "text-center"}`} style={{ zIndex: 10 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex justify-center mb-8"
      >
        <div className="relative">
          <img src={logoIcon} alt="Cylendra" className="w-20 h-20 md:w-24 md:h-24 animate-float relative z-10" />
          {/* Logo glow */}
          <div className="absolute inset-0 blur-2xl opacity-30 animate-pulse-glow" style={{
            background: "radial-gradient(circle, hsl(40 50% 54%), transparent 60%)",
          }} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <span className="label-caps mb-6 block">{content.hero.label}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="heading-xl mb-6"
      >
        {content.hero.titleBefore}{" "}
        <span className="text-gradient-gold">{content.hero.titleAccent}</span>
        <br />
        {content.hero.titleAfter}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className={`body-lg text-muted-foreground max-w-3xl mb-4 ${isRTL ? "" : "mx-auto"}`}
      >
        {content.hero.description}
      </motion.p>
      <p className={`text-sm text-muted-foreground/90 max-w-3xl mb-10 ${isRTL ? "" : "mx-auto"}`}>{content.hero.credibility}</p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
      >
        <a
          href="#ecosystem"
          className="group relative inline-flex items-center px-8 py-4 rounded-xl text-base font-semibold bg-primary text-primary-foreground transition-all duration-300 overflow-hidden"
        >
          <span className="relative z-10">{content.hero.primaryCta}</span>
          <div className="absolute inset-0 glow-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </a>
        <a
          href="#investors"
          className="inline-flex items-center px-8 py-4 rounded-xl text-base font-semibold border border-gold text-foreground hover:bg-primary/10 transition-all duration-300"
        >
          {content.hero.secondaryCta}
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
      >
        {content.hero.trust.map((item) => (
        <span key={item} className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
          {item}
        </span>
        ))}
      </motion.div>
    </div>

    {/* Bottom fade */}
    <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" style={{ zIndex: 10 }} />
  </section>
  );
};

export default HeroSection;
