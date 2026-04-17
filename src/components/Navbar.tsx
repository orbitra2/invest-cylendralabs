import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import logoDark from "@/assets/logo-dark.png";
import { useLanguage } from "@/i18n/LanguageProvider";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { content, toggleLocale, isRTL } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: isRTL ? "100%" : "0%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[60]"
      />
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container-wide flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <img src={logoDark} alt="Cylendra Labs" className="h-8 md:h-10" />
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {content.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/investor-thesis"
              className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border border-border text-foreground hover:bg-muted/40 transition-all duration-300"
            >
              {content.nav.secondaryCta}
            </a>
            <a
              href="#investors"
              className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300"
            >
              {content.nav.cta}
            </a>
            <button
              onClick={toggleLocale}
              className="inline-flex items-center px-3 py-2 rounded-lg text-xs font-semibold border border-border text-muted-foreground hover:text-foreground"
            >
              {content.nav.language}
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden pt-20"
          >
            <div className="flex flex-col items-center gap-6 pt-12">
              {content.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xl font-medium text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/investor-thesis"
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-foreground"
              >
                {content.nav.secondaryCta}
              </a>
              <a
                href="#investors"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center px-6 py-3 rounded-lg text-base font-semibold bg-primary text-primary-foreground"
              >
                {content.nav.cta}
              </a>
              <button
                onClick={toggleLocale}
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold border border-border text-muted-foreground hover:text-foreground"
              >
                {content.nav.language}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
