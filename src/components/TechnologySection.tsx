import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { ParallaxSection } from "./ParallaxSection";
import { useLanguage } from "@/i18n/LanguageProvider";

const techPoints = [
  { title: "Cloud-Native Architecture", desc: "Built on modern, serverless infrastructure for global scale from day one." },
  { title: "AI-First Design", desc: "Machine learning models integrated at the core—not bolted on as afterthoughts." },
  { title: "Modular Product Stack", desc: "Each product is independently deployable yet deeply integrated through shared APIs and data layers." },
  { title: "Real-Time Data Pipeline", desc: "Market data, user behavior, and AI outputs flow through a unified, low-latency pipeline." },
  { title: "Security & Encryption", desc: "Enterprise-grade encryption, secure authentication, and compliance-ready data handling." },
  { title: "API-First Integration", desc: "Every component communicates through well-documented APIs, enabling rapid expansion and third-party integrations." },
];

const readiness = [
  "Core product architecture designed and structured",
  "Orbitra AI engine in active development",
  "Cylendra Portal and identity system functional",
  "Calculator tool built and operational",
  "Investor hub and documentation complete",
  "Telegram bot infrastructure established",
];

const TechnologySection = () => {
  const { locale } = useLanguage();
  const localizedTechPoints =
    locale === "ar"
      ? [
          { title: "بنية سحابية أصلية", desc: "مهيأة للتوسع التشغيلي مع معمارية حديثة قابلة للنمو." },
          { title: "تصميم AI-First", desc: "الذكاء الاصطناعي جزء من النواة التشغيلية وليس إضافة سطحية." },
          { title: "هيكل معياري", desc: "كل منتج قابل للتشغيل مستقلا مع تكامل عميق عبر API وطبقات البيانات." },
          { title: "أنابيب بيانات لحظية", desc: "تدفق موحد لبيانات السوق وسلوك المستخدم ومخرجات الذكاء." },
          { title: "أمن وجاهزية", desc: "ممارسات أمان قوية ومصادقة محكمة وهيكل بيانات منظم." },
          { title: "تكامل API-First", desc: "الاتصال بين المكونات مبني على واجهات واضحة لدعم التوسع السريع." },
        ]
      : techPoints;
  const localizedReadiness =
    locale === "ar"
      ? [
          "هيكل المنتج متعدد الطبقات منظم",
          "Orbitra AI في تطوير نشط",
          "Cylendra Portal والهوية الموحدة جاهزان تشغيليا",
          "Cylendra Calculator قائم ويعمل",
          "بنية المستثمرين والمواد التعريفية جاهزة",
          "بنية Telegram التشغيلية مهيأة",
        ]
      : readiness;
  return (
  <ParallaxSection
    bgSpeed={-0.18}
    bgElement={
      <>
        <div className="absolute inset-0 bg-gradient-radial-blue opacity-20" />
        <div className="absolute -top-20 left-1/3 w-[500px] h-[500px] rounded-full blur-[150px] opacity-[0.06]" style={{ background: "hsl(213 80% 45%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full blur-[100px] opacity-[0.04]" style={{ background: "hsl(40 50% 54%)" }} />
      </>
    }
  >
    <section id="technology" className="section-padding">
      <div className="container-narrow relative z-10">
        <ScrollReveal>
          <SectionLabel label={locale === "ar" ? "التقنية والجاهزية" : "Technology & Readiness"} />
          <h2 className="heading-lg mb-6">
            {locale === "ar" ? "بنية " : "Built for "}<span className="text-gradient-gold">{locale === "ar" ? "قابلة للتوسع" : "Scale"}</span>{locale === "ar" ? " وجاهزة للتنفيذ" : ", Ready to Execute"}
          </h2>
          <p className="body-lg text-muted-foreground max-w-3xl mb-16">
            {locale === "ar"
              ? "Cylendra ليست عرضًا نظريًا. البنية منظمة وقابلة للنمو، مع تكامل طبقات المنتج والبيانات ضمن هيكل معياري."
              : "Cylendra is not a concept deck. The architecture is structured for rollout with modular integration, cloud-native scalability, and AI/data coordination."}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {localizedTechPoints.map((t, i) => (
            <ScrollReveal key={t.title} delay={i * 0.06}>
              <div className="premium-card h-full">
                <h3 className="text-sm font-semibold text-foreground mb-2">{t.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="glass-card-gold p-8">
            <h3 className="heading-md mb-6 text-center">{locale === "ar" ? "ما هو قائم بالفعل" : "What's already in place"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {localizedReadiness.map((r) => (
                <div key={r} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
                  <span className="text-sm text-muted-foreground">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </ParallaxSection>
  );
};

export default TechnologySection;
