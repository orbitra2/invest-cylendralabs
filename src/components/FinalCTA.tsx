import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { ParallaxSection } from "./ParallaxSection";
import { useLanguage } from "@/i18n/LanguageProvider";

const FinalCTA = () => {
  const { locale } = useLanguage();
  return (
  <ParallaxSection
    bgSpeed={-0.25}
    bgElement={
      <>
        <div className="absolute inset-0 bg-gradient-radial-gold opacity-40" />
        <div className="absolute inset-0 bg-gradient-radial-blue opacity-20" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-[180px] opacity-[0.1]" style={{ background: "hsl(40 50% 54%)" }} />
      </>
    }
  >
    <section className="section-padding">
      <div className="container-narrow relative z-10 text-center">
        <ScrollReveal>
          <span className="label-caps mb-6 block">{locale === "ar" ? "الفرصة" : "The Opportunity"}</span>
          <h2 className="heading-xl mb-6">
            {locale === "ar" ? "هذه مرحلة " : "This Is "}<span className="text-gradient-gold">{locale === "ar" ? "مبكرة" : "Early"}</span>.<br />
            {locale === "ar" ? "وهذه بنية " : "This Is "}<span className="text-gradient-gold">{locale === "ar" ? "حقيقية" : "Real"}</span>.<br />
            {locale === "ar" ? "وهذا مسار " : "This Is "}<span className="text-gradient-gold">{locale === "ar" ? "فئوي مؤثر" : "Category-Defining"}</span>.
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            {locale === "ar"
              ? "Cylendra تبني بنية تشغيلية لمسار التداول. التنفيذ قائم، والمرحلة الحالية مخصصة لمستثمرين يريدون الدخول قبل اتساع النافذة."
              : "Cylendra is building operating infrastructure for the trader lifecycle. Execution is underway and the current round supports disciplined scale-up."}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="mailto:investors@cylendra.com"
              className="inline-flex items-center px-10 py-4 rounded-xl text-lg font-bold bg-primary text-primary-foreground glow-gold transition-all duration-300"
            >
              {locale === "ar" ? "طلب الوصول للمستثمرين" : "Request Investor Access"}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="/investor-thesis"
              className="inline-flex items-center px-10 py-4 rounded-xl text-lg font-semibold border border-gold text-foreground hover:bg-primary/10 transition-all duration-300"
            >
              {locale === "ar" ? "مراجعة الأطروحة الاستثمارية" : "Review the Investor Thesis"}
            </motion.a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-xs text-muted-foreground max-w-xl mx-auto">
            {locale === "ar"
              ? "مخصص للمستثمرين المؤهلين. كل استثمار ينطوي على مخاطر، ولا توجد أي ضمانات لعوائد."
              : "For qualified participants only. All investments carry risk and no return guarantees are made."}
          </p>
        </ScrollReveal>
      </div>
    </section>
  </ParallaxSection>
  );
};

export default FinalCTA;
