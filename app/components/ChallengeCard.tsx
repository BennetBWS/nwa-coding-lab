"use client";

import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import type { Challenge, Category, Level } from "@/lib/types";
import CategoryBadge from "./CategoryBadge";
import LevelBadge from "./LevelBadge";

interface ChallengeCardProps {
  challenge: Challenge;
  category: Category;
  level: Level;
  variant?: "light" | "dark";
}

const IFRAME_W = 1920;
const IFRAME_H = 1080;

export default function ChallengeCard({
  challenge,
  category,
  level,
  variant = "light",
}: ChallengeCardProps) {
  const isDark = variant === "dark";
  const demoSrc = `/demo/${challenge.id}-${challenge.slug}/index.html`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.22);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const sx = w / IFRAME_W;
      const sy = h / IFRAME_H;
      setScale(Math.max(sx, sy));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <Link
      href={`/challenges/${challenge.slug}`}
      className={`group block rounded-2xl overflow-hidden transition-colors duration-200 ${
        isDark
          ? "bg-white/5 border border-white/10 hover:border-white/20"
          : "bg-bg border border-line hover:border-muted"
      }`}
    >
      {/* Thumbnail — iframe preview */}
      <div
        ref={containerRef}
        className={`relative aspect-[16/9] overflow-hidden ${isDark ? "bg-white/5" : "bg-bg2"}`}
      >
        <iframe
          src={demoSrc}
          className="absolute top-0 left-0 pointer-events-none select-none border-0"
          style={{
            width: `${IFRAME_W}px`,
            height: `${IFRAME_H}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          title={challenge.title}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
          <span className="text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wide">
            View Challenge →
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <CategoryBadge name={category.name} color={category.color} variant={variant} />
          <LevelBadge name={level.name} color={level.color} variant={variant} />
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[11px] font-mono ${isDark ? "text-white/60" : "text-muted"}`}>
            {challenge.id}
          </span>
        </div>
        <h3
          className={`text-lg font-bold tracking-tight-apple mb-1 transition-colors ${
            isDark
              ? "text-white group-hover:text-accent"
              : "text-text group-hover:text-accent"
          }`}
        >
          {challenge.title}
        </h3>
        <p className={`text-sm mb-3 ${isDark ? "text-white/70" : "text-muted"}`}>
          {challenge.subtitle}
        </p>
        <p className={`text-sm line-clamp-2 mb-4 leading-relaxed ${isDark ? "text-white/60" : "text-muted/80"}`}>
          {challenge.description}
        </p>

        <div
          className={`flex items-center justify-between text-[11px] pt-3 border-t ${
            isDark ? "text-white/50 border-white/10" : "text-muted border-line"
          }`}
        >
          <span>{challenge.techStack.join(" / ")}</span>
          <span>{challenge.estimatedHours}h</span>
        </div>
      </div>
    </Link>
  );
}
