import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/i18n/LanguageProvider";

const InvestorThesis = () => {
  const { locale, isRTL } = useLanguage();

  const copy =
    locale === "ar"
      ? {
          label: "الأطروحة الاستثمارية",
          title: "لماذا Cylendra الآن؟",
          intro:
            "Cylendra تبني طبقة تشغيل متكاملة لمسار المتداول، وليس أداة مفردة. الأطروحة تقوم على تحويل السلوك إلى قيمة متكررة عبر منظومة مترابطة.",
          bullets: [
            "الطبقة الأساسية موجودة: بنية المنتج، الهوية الموحدة، ومكونات القرار الأساسية.",
            "التمويل الحالي مخصص لتسريع التنفيذ والانتقال من مرحلة التأسيس إلى النمو.",
            "محرك الدخل الأساسي هو Orbitra AI باشتراكات متكررة، مع طبقات توسع مدروسة.",
            "المنظومة مصممة لزيادة الاستبقاء والتحويل المتقاطع بدل الاعتماد على قناة واحدة.",
          ],
          round: "هيكلة الجولة",
          roundText:
            "الجولة الحالية موجهة لمستثمرين مبكرين لدعم توسيع المنتج والتوزيع وتكامل طبقات المنظومة، مع التزام بخطاب استثماري منضبط وبدون وعود مالية.",
          use: "استخدام التمويل",
          useItems: [
            "تسريع تطوير المنتج الأساسي",
            "توسيع طبقة الذكاء الاصطناعي والبيانات",
            "تحسين اكتساب المستخدم والتحويل",
            "تعزيز البنية التشغيلية والقانونية",
          ],
          cta: "طلب الوصول للمستثمرين",
        }
      : {
          label: "Investor Thesis",
          title: "Why Cylendra, Why Now",
          intro:
            "Cylendra is building operating infrastructure for the trader lifecycle, not a standalone feature product. The thesis is to convert behavior into recurring value through a connected system.",
          bullets: [
            "Core foundation is already in place: product architecture, unified identity, and decision-support layers.",
            "This round funds execution acceleration from foundation stage into growth stage.",
            "Orbitra AI is the primary monetization engine, supported by disciplined expansion layers.",
            "The ecosystem is designed for retention and cross-product conversion, not single-channel dependency.",
          ],
          round: "Round Structure",
          roundText:
            "The current round is designed for early investors to support product velocity, ecosystem integration, and go-to-market depth with disciplined, non-speculative positioning.",
          use: "Use of Funds",
          useItems: [
            "Core product acceleration",
            "AI and data layer expansion",
            "Acquisition and conversion systems",
            "Operational and legal readiness",
          ],
          cta: "Request Investor Access",
        };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="section-padding">
        <div className={`container-narrow ${isRTL ? "text-right" : ""}`}>
          <span className="label-caps mb-4 inline-block">{copy.label}</span>
          <h1 className="heading-lg mb-6">{copy.title}</h1>
          <p className="body-lg text-muted-foreground max-w-3xl mb-10">{copy.intro}</p>

          <div className="premium-card mb-8">
            <ul className="space-y-3">
              {copy.bullets.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="premium-card">
              <h2 className="text-xl font-semibold mb-3">{copy.round}</h2>
              <p className="text-sm text-muted-foreground">{copy.roundText}</p>
            </div>
            <div className="premium-card">
              <h2 className="text-xl font-semibold mb-3">{copy.use}</h2>
              <ul className="space-y-2">
                {copy.useItems.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`mt-10 ${isRTL ? "text-right" : "text-left"}`}>
            <a
              href="mailto:investors@cylendra.com"
              className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold bg-primary text-primary-foreground"
            >
              {copy.cta}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default InvestorThesis;
