"use client";

import { useEffect, useState } from "react";

export default function HeroTitle() {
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

  const words = ["Coding", "Lab"];

  return (
    <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter-apple mb-6 text-balance leading-[1.05] text-white">
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block hero-word"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: `opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)`,
            transitionDelay: `${250 + i * 150}ms`,
          }}
        >
          {word}
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </h1>
  );
}
