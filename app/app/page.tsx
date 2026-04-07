import Link from "next/link";
import {
  getAllCategories,
  getChallengesGroupedByCategory,
  getLevel,
  getStats,
} from "@/lib/data";
import ChallengeCard from "@/components/ChallengeCard";
import HeroEyebrow from "@/components/HeroEyebrow";
import HeroTitle from "@/components/HeroTitle";
import HeroSubtitle from "@/components/HeroSubtitle";
import HeroVideo from "@/components/HeroVideo";
import CountUpStat from "@/components/CountUpStat";
import FadeUp from "@/components/FadeUp";
import type { CategoryId } from "@/lib/types";

export default function Home() {
  const stats = getStats();
  const categories = getAllCategories();
  const grouped = getChallengesGroupedByCategory();
  const totalCategories = categories.length;

  return (
    <>
      {/* ── Hero: video background (dark) ── */}
      <section className="relative w-full h-screen min-h-[100svh] overflow-hidden">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <HeroEyebrow />
          <HeroTitle />
          <HeroSubtitle />
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/20 w-full max-w-xs md:max-w-none mt-10 md:mt-20">
            <div className="text-center pt-6 first:pt-0 md:pt-0 md:px-10">
              <CountUpStat target={stats.totalChallenges} label="課題" variant="light" />
            </div>
            <div className="text-center pt-6 md:pt-0 md:px-10">
              <CountUpStat target={stats.totalCategories} label="カテゴリ" variant="light" />
            </div>
            <div className="text-center pt-6 md:pt-0 md:px-10">
              <CountUpStat target={stats.totalHours} suffix="h" label="累計学習時間" variant="light" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories overview (white) ── */}
      <section id="categories" className="py-24 md:py-32 bg-bg">
        <div className="container-app">
          <FadeUp>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter-apple mb-16 text-text">
              Categories
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <FadeUp key={cat.id} delay={i * 80}>
                <Link
                  href={`/categories/${cat.id}`}
                  className="group block bg-bg border border-line rounded-2xl p-7 hover:border-muted transition-colors duration-200"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-3xl">{cat.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight-apple text-text group-hover:text-accent transition-colors">
                        {cat.nameEn}
                      </h3>
                      <p className="text-muted text-sm">{cat.name}</p>
                    </div>
                  </div>
                  <p className="text-muted text-sm leading-relaxed line-clamp-2 mb-4">
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-muted pt-3 border-t border-line">
                    <span>
                      {grouped[cat.id as CategoryId]?.length ?? 0} 課題
                    </span>
                    <span>
                      案件需要{"★".repeat(cat.demand)}
                      {"☆".repeat(5 - cat.demand)}
                    </span>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category sections (alternating dark/light) ── */}
      {categories.map((cat, i) => {
        const challenges = grouped[cat.id as CategoryId];
        if (!challenges?.length) return null;

        const isDark = i % 2 === 0; // 0:Food=dark, 1:Corporate=light, ...
        const variant = isDark ? "dark" : "light";
        const bgClass = isDark ? "bg-[#1D1D1F]" : "bg-bg";
        const headingColor = isDark ? "text-white" : "text-text";
        const descColor = isDark ? "text-white/70" : "text-muted";
        const categoryNum = String(i + 1).padStart(2, "0");

        return (
          <section key={cat.id} className={`py-24 md:py-32 ${bgClass}`}>
            <div className="container-app">
              {/* Section header */}
              <FadeUp>
                <div className="mb-16 md:mb-20">
                  <p className="text-accent text-sm md:text-base font-medium tracking-wide mb-3">
                    Category {categoryNum} / {String(totalCategories).padStart(2, "0")}
                  </p>
                  <h2 className={`text-4xl md:text-6xl font-bold tracking-tighter-apple mb-6 ${headingColor}`}>
                    {cat.icon} {cat.nameEn}
                  </h2>
                  <p className={`text-base md:text-lg max-w-2xl ${descColor}`}>
                    {cat.description}
                  </p>
                </div>
              </FadeUp>

              {/* Challenge cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {challenges.map((ch, j) => {
                  const level = getLevel(ch.level);
                  return (
                    <FadeUp key={ch.id} delay={j * 80}>
                      <ChallengeCard
                        challenge={ch}
                        category={cat}
                        level={level!}
                        variant={variant}
                      />
                    </FadeUp>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
