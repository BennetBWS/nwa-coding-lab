"use client";

import { useEffect, useState } from "react";

export default function HeroSubtitle() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p
      className="text-white/70 text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)`,
        transitionDelay: "550ms",
      }}
    >
      クラウドワークス案件を見据えた模写コーディング練習。
      <br className="hidden md:block" />
      業種 &times; 難易度で、実案件に直結するスキルを。
    </p>
  );
}
