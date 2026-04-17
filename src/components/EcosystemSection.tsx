import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const products = [
  { id: "learn", name: "Cyle Learn", role: "Acquisition & Education", desc: "Gamified learning funnels beginners into the ecosystem", angle: -90 },
  { id: "pulse", name: "Crypto Pulse", role: "Engagement & Retention", desc: "Real-time signals keep users active daily", angle: -30 },
  { id: "calc", name: "Cylendra Calculator", role: "Decision Support", desc: "Risk tools build trust and drive upgrades", angle: 30 },
  { id: "portal", name: "Cylendra Portal", role: "Identity & Hub", desc: "Unified identity enables cross-product lock-in", angle: 90 },
  { id: "token", name: "Cylee Token", role: "Economic Layer (Future)", desc: "Token economy aligns incentives at scale", angle: 150, future: true },
];

const connections = [
  { from: "learn", to: "core", label: "Educated users" },
  { from: "pulse", to: "core", label: "Engaged users" },
  { from: "calc", to: "core", label: "Trust & conversion" },
  { from: "portal", to: "core", label: "Unified data" },
  { from: "token", to: "core", label: "Incentive layer" },
  { from: "learn", to: "pulse", label: "User flow" },
  { from: "pulse", to: "calc", label: "Decision triggers" },
  { from: "portal", to: "learn", label: "SSO & progress" },
];

const EcosystemSection = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { locale, isRTL } = useLanguage();
  const localizedProducts =
    locale === "ar"
      ? [
          { id: "learn", name: "Cyle Learn", role: "الاكتساب والتعلم", desc: "تعلم تفاعلي يجذب المستخدمين الجدد إلى المنظومة", angle: -90 },
          { id: "pulse", name: "Crypto Pulse", role: "التفاعل والاستبقاء", desc: "إشارات لحظية تحافظ على نشاط المستخدم اليومي", angle: -30 },
          { id: "calc", name: "Cylendra Calculator", role: "دعم القرار", desc: "أدوات مخاطر تبني الثقة وتدعم الترقية", angle: 30 },
          { id: "portal", name: "Cylendra Portal", role: "الهوية والمركز", desc: "هوية موحدة تعزز ترابط المنتجات", angle: 90 },
          { id: "token", name: "Cylee Token", role: "طبقة اقتصادية مستقبلية", desc: "نظام حوافز قابل للتوسع مستقبلا", angle: 150, future: true },
        ]
      : products;
  const localizedConnections =
    locale === "ar"
      ? [
          { from: "learn", to: "core", label: "مستخدمون متعلمون" },
          { from: "pulse", to: "core", label: "مستخدمون متفاعلون" },
          { from: "calc", to: "core", label: "ثقة وتحويل" },
          { from: "portal", to: "core", label: "بيانات موحدة" },
          { from: "token", to: "core", label: "طبقة الحوافز" },
          { from: "learn", to: "pulse", label: "تدفق المستخدم" },
          { from: "pulse", to: "calc", label: "محفزات القرار" },
          { from: "portal", to: "learn", label: "هوية وتقدم" },
        ]
      : connections;

  const copy =
    locale === "ar"
      ? {
          label: "هيكل المنظومة",
          title: "منظومة واحدة",
          accent: "متصلة",
          desc: "كل منتج يؤدي دورًا واضحًا في دورة المستخدم ويغذي طبقات المنظومة التالية.",
          hover: "مرر على أي عقدة لاستكشاف العلاقة",
          status: { core: "الأساس", current: "قائم", development: "قيد التطوير", future: "طبقة مستقبلية" },
        }
      : {
          label: "Ecosystem Architecture",
          title: "One",
          accent: "Connected System",
          desc: "Each product has a specific lifecycle role and feeds value into the next layer.",
          hover: "Hover on any node to explore connections",
          status: { core: "Core", current: "Current", development: "In Development", future: "Future Layer" },
        };

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const w = Math.min(containerRef.current.offsetWidth, 700);
        setDimensions({ width: w, height: w });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;
  const radius = dimensions.width * 0.34;
  const coreRadius = dimensions.width * 0.1;

  const nodePositions: Record<string, { x: number; y: number }> = { core: { x: cx, y: cy } };
  localizedProducts.forEach((p) => {
    const rad = (p.angle * Math.PI) / 180;
    nodePositions[p.id] = { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  });

  const isActive = (id: string) => !activeNode || activeNode === id || localizedConnections.some(
    (c) => (c.from === activeNode && c.to === id) || (c.to === activeNode && c.from === id)
  );

  return (
    <section id="ecosystem" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
      <div className="container-narrow relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionLabel label={copy.label} />
            <h2 className="heading-lg mb-6">
              {copy.title} <span className="text-gradient-gold">{copy.accent}</span>
              {locale === "ar" ? "، ست طبقات منتج" : ", Six Product Layers"}
            </h2>
            <p className="body-lg text-muted-foreground max-w-3xl mx-auto">
              {copy.desc}
            </p>
            <p className="text-sm text-muted-foreground mt-3">{copy.hover}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px]">
              {Object.values(copy.status).map((item, idx) => (
                <span
                  key={item}
                  className={`px-2 py-1 rounded-full ${
                    idx === 0
                      ? "bg-primary/20 text-primary"
                      : idx === 1
                        ? "bg-emerald-500/15 text-emerald-400"
                        : idx === 2
                          ? "bg-blue-500/15 text-blue-300"
                          : "bg-muted text-muted-foreground"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div ref={containerRef} className="relative max-w-[700px] mx-auto">
            <svg width={dimensions.width} height={dimensions.height} className="w-full h-auto">
              {/* Orbital ring */}
              <circle cx={cx} cy={cy} r={radius} fill="none" stroke="hsl(40 50% 54% / 0.08)" strokeWidth={1} strokeDasharray="6 4" />

              {/* Connection lines */}
              {localizedConnections.map((conn, i) => {
                const from = nodePositions[conn.from];
                const to = nodePositions[conn.to];
                if (!from || !to) return null;

                const active = !activeNode || activeNode === conn.from || activeNode === conn.to;

                return (
                  <motion.line
                    key={i}
                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke={active ? "hsl(40 50% 54%)" : "hsl(240 6% 16%)"}
                    strokeWidth={active && activeNode ? 2 : 1}
                    strokeOpacity={active ? (activeNode ? 0.6 : 0.15) : 0.05}
                    strokeDasharray={conn.from === "token" || conn.to === "token" ? "4 4" : "none"}
                    initial={false}
                    animate={{ strokeOpacity: active ? (activeNode ? 0.6 : 0.15) : 0.05 }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })}

              {/* Animated data flow particles on active connections */}
              {activeNode && localizedConnections
                .filter((c) => c.from === activeNode || c.to === activeNode)
                .map((conn, i) => {
                  const from = nodePositions[conn.from];
                  const to = nodePositions[conn.to];
                  if (!from || !to) return null;
                  return (
                    <circle key={`particle-${i}`} r={3} fill="hsl(40 50% 54%)">
                      <animateMotion dur="2s" repeatCount="indefinite"
                        path={`M${from.x},${from.y} L${to.x},${to.y}`} />
                    </circle>
                  );
                })}

              {/* Core node */}
              <g
                onMouseEnter={() => setActiveNode("core")}
                onMouseLeave={() => setActiveNode(null)}
                className="cursor-pointer"
              >
                {/* Glow */}
                <circle cx={cx} cy={cy} r={coreRadius + 8} fill="hsl(40 50% 54% / 0.08)">
                  <animate attributeName="r" values={`${coreRadius + 6};${coreRadius + 14};${coreRadius + 6}`} dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0.15;0.4" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx={cx} cy={cy} r={coreRadius} fill="hsl(240 8% 8%)" stroke="hsl(40 50% 54%)" strokeWidth={2} />
                <text x={cx} y={cy - 8} textAnchor="middle" fill="hsl(40 50% 54%)" fontSize={dimensions.width * 0.022} fontWeight="700" fontFamily="Space Grotesk">
                  Orbitra AI
                </text>
                <text x={cx} y={cy + 10} textAnchor="middle" fill="hsl(240 5% 55%)" fontSize={dimensions.width * 0.016} fontFamily="Inter">
                  {locale === "ar" ? "المحرك الأساسي" : "Core Engine"}
                </text>
              </g>

              {/* Product nodes */}
              {localizedProducts.map((p) => {
                const pos = nodePositions[p.id];
                const nodeR = dimensions.width * 0.065;
                const active = isActive(p.id);

                return (
                  <g
                    key={p.id}
                    onMouseEnter={() => setActiveNode(p.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    className="cursor-pointer"
                  >
                    <motion.circle
                      cx={pos.x} cy={pos.y} r={nodeR}
                      fill={active ? "hsl(240 8% 10%)" : "hsl(240 8% 6%)"}
                      stroke={active ? (p.future ? "hsl(240 5% 35%)" : "hsl(40 50% 54%)") : "hsl(240 6% 16%)"}
                      strokeWidth={activeNode === p.id ? 2.5 : 1.5}
                      initial={false}
                      animate={{ scale: activeNode === p.id ? 1.08 : 1 }}
                      transition={{ duration: 0.2 }}
                      style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                    />
                    <text x={pos.x} y={pos.y - 6} textAnchor="middle" fill={active ? "hsl(210 20% 95%)" : "hsl(240 5% 35%)"} fontSize={dimensions.width * 0.019} fontWeight="600" fontFamily="Space Grotesk">
                      {p.name}
                    </text>
                    <text x={pos.x} y={pos.y + 10} textAnchor="middle" fill={active ? "hsl(240 5% 55%)" : "hsl(240 5% 30%)"} fontSize={dimensions.width * 0.014} fontFamily="Inter">
                      {p.role}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Info tooltip */}
            {activeNode && activeNode !== "core" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 glass-card-gold px-5 py-3 text-center max-w-xs"
              >
                <div className="text-sm font-semibold text-foreground font-display">
                  {localizedProducts.find((p) => p.id === activeNode)?.name}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {localizedProducts.find((p) => p.id === activeNode)?.desc}
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {localizedConnections
                    .filter((c) => c.from === activeNode || c.to === activeNode)
                    .map((c, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                        {c.label}
                      </span>
                    ))}
                </div>
              </motion.div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default EcosystemSection;
