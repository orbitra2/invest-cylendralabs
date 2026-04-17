import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/i18n/LanguageProvider";

const WhatsBuilt = () => {
  const { locale, isRTL } = useLanguage();
  const copy =
    locale === "ar"
      ? {
          label: "جاهزية التنفيذ",
          title: "ما الذي تم بناؤه بالفعل؟",
          desc: "توضيح المرحلة الحالية جزء أساسي من المصداقية الاستثمارية. فيما يلي توزيع واضح بين ما هو قائم وما هو قيد التطوير وما هو مستقبلي.",
          sections: [
            {
              title: "Built / Structured",
              items: ["هيكلية المنتج متعددة الطبقات", "الهوية الموحدة عبر Cylendra Portal", "Cylendra Calculator كطبقة دعم قرار", "بنية المستثمرين والوثائق الأساسية"],
            },
            {
              title: "In Development",
              items: ["توسيع Orbitra AI كمحرك اشتراكات", "تكاملات أعمق بين الطبقات", "مسارات تحويل واستبقاء أعلى دقة"],
            },
            {
              title: "Future Layer",
              items: ["Cylee Token كطبقة حوافز", "Marketplace للاستراتيجيات", "White-label surfaces للتوسع"],
            },
          ],
        }
      : {
          label: "Execution Readiness",
          title: "What Is Already Built",
          desc: "Stage clarity is a credibility requirement for investor communication. The split below clarifies what exists, what is in rollout, and what is future.",
          sections: [
            {
              title: "Built / Structured",
              items: ["Multi-layer product architecture", "Unified identity through Cylendra Portal", "Cylendra Calculator as decision support layer", "Investor infrastructure and core documentation"],
            },
            {
              title: "In Development",
              items: ["Orbitra AI expansion as subscription core", "Deeper cross-product orchestration", "Higher-precision conversion and retention loops"],
            },
            {
              title: "Future Layer",
              items: ["Cylee Token incentive layer", "Strategy marketplace", "White-label expansion surfaces"],
            },
          ],
        };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="section-padding">
        <div className={`container-narrow ${isRTL ? "text-right" : ""}`}>
          <span className="label-caps mb-4 inline-block">{copy.label}</span>
          <h1 className="heading-lg mb-6">{copy.title}</h1>
          <p className="body-lg text-muted-foreground max-w-3xl mb-10">{copy.desc}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {copy.sections.map((section) => (
              <div key={section.title} className="premium-card">
                <h2 className="text-xl font-semibold mb-3">{section.title}</h2>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default WhatsBuilt;
