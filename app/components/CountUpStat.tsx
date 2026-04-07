"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useCountUp } from "@/lib/hooks/useCountUp";

interface CountUpStatProps {
  target: number;
  suffix?: string;
  label: string;
  variant?: "dark" | "light";
}

export default function CountUpStat({
  target,
  suffix = "",
  label,
  variant = "dark",
}: CountUpStatProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();
  const value = useCountUp(target, isInView, 1500);

  const numberColor = variant === "light" ? "text-white" : "text-text";
  const labelColor = variant === "light" ? "text-white/60" : "text-muted";

  return (
    <div ref={ref}>
      <p className={`text-4xl md:text-5xl font-bold tracking-tighter-apple whitespace-nowrap ${numberColor}`}>
        {value}
        {suffix && <span className="text-xl md:text-2xl">{suffix}</span>}
      </p>
      <p className={`text-sm mt-1 whitespace-nowrap ${labelColor}`}>{label}</p>
    </div>
  );
}
