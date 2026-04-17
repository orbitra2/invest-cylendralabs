import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // -1 to 1, negative = slower, positive = faster
  className?: string;
}

export const ParallaxLayer = ({ children, speed = -0.15, className = "" }: ParallaxLayerProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * -120, speed * 120]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};

interface ParallaxSectionProps {
  children: React.ReactNode;
  bgSpeed?: number;
  bgElement?: React.ReactNode;
  className?: string;
}

export const ParallaxSection = ({ children, bgSpeed = -0.2, bgElement, className = "" }: ParallaxSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [bgSpeed * -150, bgSpeed * 150]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {bgElement && (
        <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none" aria-hidden>
          {bgElement}
        </motion.div>
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export function useParallax(inputRange: [number, number] = [-100, 100]): { ref: React.RefObject<HTMLDivElement>; y: MotionValue<number> } {
  const ref = useRef<HTMLDivElement>(null!);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], inputRange);
  return { ref, y };
}

export default ParallaxSection;
