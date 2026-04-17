import logoDark from "@/assets/logo-dark.png";
import { useLanguage } from "@/i18n/LanguageProvider";

const Footer = () => {
  const { content, locale, isRTL } = useLanguage();
  const footerLinks = [...content.nav.links, { label: locale === "ar" ? "ما تم بناؤه" : "What's Built", href: "/what-is-built" }];

  return (
  <footer className="border-t border-border py-16">
    <div className="container-narrow">
      <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-12">
        <div className={`max-w-sm ${isRTL ? "text-right" : ""}`}>
          <img src={logoDark} alt="Cylendra Labs" className="h-8 mb-4" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {locale === "ar"
              ? "نبني نظام تشغيل دورة المتداول بمنظومة AI SaaS متكاملة تدعم التعلم والقرار والاستبقاء."
              : "Building the operating system for the trading lifecycle with an integrated AI SaaS ecosystem."}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className={isRTL ? "text-left" : "text-right"}>
          <a
            href="mailto:investors@cylendra.com"
            className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            {locale === "ar" ? "وصول المستثمرين" : "Investor Access"}
          </a>
          <div className="mt-3 text-xs text-muted-foreground">
            <a href="mailto:info@cylendra.com" className="hover:text-foreground transition-colors">info@cylendra.com</a>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Cylendra Labs. {locale === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
        </p>
        <p className={`text-xs text-muted-foreground max-w-2xl text-center ${isRTL ? "md:text-left" : "md:text-right"}`}>
          {locale === "ar"
            ? "هذا الموقع لأغراض تعريفية فقط ولا يمثل نصيحة استثمارية أو عرضًا للأوراق المالية. جميع الاستثمارات تنطوي على مخاطر."
            : "This website is for informational purposes only and does not constitute investment advice or a securities offer. All investments involve risk."}
        </p>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
