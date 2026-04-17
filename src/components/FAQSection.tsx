import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { useLanguage } from "@/i18n/LanguageProvider";

const faqs = [
  {
    q: "Is Cylendra a trading platform?",
    a: "No. Cylendra does not execute trades or hold user funds. It is a SaaS ecosystem that provides education, analytics, decision support, and engagement tools across the trading lifecycle. Users make their own decisions and execute on their preferred exchanges.",
  },
  {
    q: "Is this just a signals business?",
    a: "Signals are one layer—Crypto Pulse—within a much larger system. Cylendra's value lies in the integrated lifecycle: learning, engagement, AI-powered decision support, risk management, retention, and ecosystem monetization. No competitor offers this end-to-end architecture.",
  },
  {
    q: "What has already been built?",
    a: "Core product architecture is designed and structured. Orbitra AI is in active development. The Cylendra Portal, Calculator, and investor infrastructure are functional. Telegram bot systems are established. This is a building company, not a concept.",
  },
  {
    q: "Where does revenue come from?",
    a: "Primary revenue comes from Orbitra AI subscriptions (tiered SaaS). Secondary streams include premium feature upgrades, and future revenue from the strategy marketplace, white-label solutions, and token utility layer.",
  },
  {
    q: "Why is this defensible?",
    a: "Defensibility comes from ecosystem integration, unified user data across six products, behavioral lock-in through progression systems, network effects, high switching costs, and the compounding advantage of lifecycle orchestration. No single-tool competitor can replicate this architecture quickly.",
  },
  {
    q: "Why start with this wedge?",
    a: "Crypto trading has the highest density of underserved retail users, the fastest adoption of AI tools, and the least sophisticated existing solutions. It's the ideal proving ground for a system-level approach before expanding to broader financial markets.",
  },
  {
    q: "How does the token fit into the roadmap?",
    a: "Cylee Token is a planned future layer—not the core business. It's designed to align incentives, reward ecosystem participation, and enable community governance. The business model works with or without a token; the token amplifies what's already working.",
  },
  {
    q: "What stage is the company in today?",
    a: "Cylendra is in its Foundation phase: core products under development, architecture designed, initial user acquisition channels established, and investor relations infrastructure complete. The current round funds the transition from Foundation to Growth.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState<number | null>(null);
  const { locale, isRTL } = useLanguage();
  const localizedFaqs =
    locale === "ar"
      ? [
          { q: "هل Cylendra منصة تنفيذ تداول؟", a: "لا. Cylendra لا تنفذ الصفقات ولا تحتفظ بأموال المستخدمين. هي منظومة SaaS لدعم التعلم والقرار والاستبقاء." },
          { q: "هل المشروع مجرد خدمة إشارات؟", a: "الإشارات تمثل طبقة واحدة فقط. القيمة الأساسية في التكامل عبر دورة المستخدم كاملة." },
          { q: "ما الذي تم بناؤه بالفعل؟", a: "تم بناء هيكل المنتج وتفعيل طبقات تشغيل أساسية، مع تطوير مستمر لمحرك Orbitra AI وتكامل المنظومة." },
          { q: "كيف يحقق المشروع الإيراد؟", a: "محرك الإيراد الأساسي هو اشتراكات Orbitra AI، مع طبقات ثانوية وحالية ومستقبلية للتوسع." },
          { q: "لماذا هذا النموذج دفاعي؟", a: "بسبب تكامل الطبقات، تراكم البيانات السلوكية، وكلفة الانتقال المرتفعة عبر الهوية الموحدة." },
          { q: "لماذا البدء بسوق الكريبتو؟", a: "لأنه سوق سريع الحركة وعالي التفاعل ويعد بيئة مناسبة لإثبات نموذج دورة الحياة." },
          { q: "كيف يندمج Cylee Token في الخطة؟", a: "كطبقة مستقبلية للحوافز، وليس وعدًا استثماريًا أو محركًا وحيدًا للنشاط." },
          { q: "ما مرحلة الشركة الآن؟", a: "مرحلة تأسيس متقدم مع جاهزية بنيوية وانتقال عملي نحو مرحلة النمو." },
        ]
      : faqs;

  return (
    <section className="section-padding relative">
      <div className="container-narrow">
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionLabel label={locale === "ar" ? "الأسئلة الشائعة" : "FAQ"} />
            <h2 className="heading-lg mb-6">
              {locale === "ar" ? "إجابات " : "Investor "}<span className="text-gradient-gold">{locale === "ar" ? "أسئلة المستثمرين" : "Questions"}</span>{locale === "ar" ? "" : ", Answered"}
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto space-y-3">
          {localizedFaqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="premium-card !p-0 overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className={`w-full flex items-center justify-between p-5 ${isRTL ? "text-right" : "text-left"}`}
                >
                  <span className="text-base font-medium text-foreground pr-4">{faq.q}</span>
                  <span className={`text-primary text-xl transition-transform duration-300 shrink-0 ${open === i ? "rotate-45" : ""}`}>+</span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
