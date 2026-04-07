import Link from "next/link";
import type { Challenge, Category, Level } from "@/lib/types";
import CategoryBadge from "./CategoryBadge";
import LevelBadge from "./LevelBadge";

interface ChallengeCardProps {
  challenge: Challenge;
  category: Category;
  level: Level;
  variant?: "light" | "dark";
}

export default function ChallengeCard({
  challenge,
  category,
  level,
  variant = "light",
}: ChallengeCardProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href={`/challenges/${challenge.slug}`}
      className={`group block rounded-2xl overflow-hidden transition-colors duration-200 ${
        isDark
          ? "bg-white/5 border border-white/10 hover:border-white/20"
          : "bg-bg border border-line hover:border-muted"
      }`}
    >
      {/* Thumbnail area */}
      <div
        className="h-40 flex items-center justify-center"
        style={{
          backgroundColor: isDark
            ? `${category.color}15`
            : `${category.color}08`,
        }}
      >
        <span className="text-5xl opacity-40 group-hover:opacity-60 transition-opacity duration-200">
          {category.icon}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <CategoryBadge name={category.name} color={category.color} variant={variant} />
          <LevelBadge name={level.name} color={level.color} variant={variant} />
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[11px] font-mono ${isDark ? "text-white/50" : "text-muted"}`}>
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
        <p className={`text-sm mb-3 ${isDark ? "text-white/60" : "text-muted"}`}>
          {challenge.subtitle}
        </p>
        <p className={`text-sm line-clamp-2 mb-4 leading-relaxed ${isDark ? "text-white/50" : "text-muted/80"}`}>
          {challenge.description}
        </p>

        <div
          className={`flex items-center justify-between text-[11px] pt-3 border-t ${
            isDark ? "text-white/40 border-white/10" : "text-muted border-line"
          }`}
        >
          <span>{challenge.techStack.join(" / ")}</span>
          <span>{challenge.estimatedHours}h</span>
        </div>
      </div>
    </Link>
  );
}
