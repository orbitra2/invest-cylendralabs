import { useCountUp } from "../hooks/useCountUp";

interface AnimatedStatProps {
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
  duration?: number;
  decimals?: number;
}

const AnimatedStat = ({ end, prefix = "", suffix = "", label, duration = 2000, decimals = 0 }: AnimatedStatProps) => {
  const { ref, display } = useCountUp({ end, prefix, suffix, duration, decimals });
  return (
    <div ref={ref} className="glass-card-gold p-6 text-center">
      <div className="text-3xl md:text-4xl font-bold text-gradient-gold font-display mb-2">{display}</div>
      <p className="text-xs md:text-sm text-muted-foreground">{label}</p>
    </div>
  );
};

export default AnimatedStat;
