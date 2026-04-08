import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllCategories,
  getChallengesByCategory,
  getCategory,
  getLevel,
} from "@/lib/data";
import ChallengeCard from "@/components/ChallengeCard";
import FadeUp from "@/components/FadeUp";
import type { CategoryId } from "@/lib/types";

export function generateStaticParams() {
  return getAllCategories().map((cat) => ({ category: cat.id }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}) {
  const category = getCategory(params.category as CategoryId);
  if (!category) return {};
  return {
    title: `${category.name} — NWA Coding Lab`,
    description: category.description,
  };
}

export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const category = getCategory(params.category as CategoryId);
  if (!category) notFound();

  const challenges = getChallengesByCategory(category.id);

  return (
    <>
      {/* Hero header (dark) */}
      <section className="bg-[#1D1D1F] pt-24 pb-16 md:pb-20">
        <div className="container-app">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-10">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/80">{category.name}</span>
          </nav>

          {/* Header */}
          <div className="flex items-center gap-5 mb-6">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter-apple leading-[1.05] text-white">
                {category.nameEn}
              </h1>
              <p className="text-white/70 text-lg mt-1">{category.name}</p>
            </div>
          </div>
          <p className="text-white/60 leading-relaxed max-w-2xl">
            {category.description}
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-white/50">
            <span>{challenges.length} 課題</span>
            <span>
              案件需要 {"★".repeat(category.demand)}
              {"☆".repeat(5 - category.demand)}
            </span>
          </div>
        </div>
      </section>

      {/* Challenges Grid (white) */}
      <section className="py-24 md:py-32 bg-bg">
        <div className="container-app">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((ch, i) => {
              const level = getLevel(ch.level)!;
              return (
                <FadeUp key={ch.id} delay={i * 80}>
                  <ChallengeCard
                    challenge={ch}
                    category={category}
                    level={level}
                  />
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
