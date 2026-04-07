import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllCategories,
  getChallengesByCategory,
  getCategory,
  getLevel,
} from "@/lib/data";
import ChallengeCard from "@/components/ChallengeCard";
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
    <div className="pt-24 pb-20">
      <div className="container-app">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted mb-10">
          <Link href="/" className="hover:text-text transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-text">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-5 mb-5">
            <span className="text-5xl">{category.icon}</span>
            <div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter-apple leading-[1.05]">
                {category.nameEn}
              </h1>
              <p className="text-muted text-lg mt-1">{category.name}</p>
            </div>
          </div>
          <p className="text-muted leading-relaxed max-w-2xl">
            {category.description}
          </p>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted">
            <span>{challenges.length} 課題</span>
            <span>
              案件需要 {"★".repeat(category.demand)}
              {"☆".repeat(5 - category.demand)}
            </span>
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {challenges.map((ch) => {
            const level = getLevel(ch.level)!;
            return (
              <ChallengeCard
                key={ch.id}
                challenge={ch}
                category={category}
                level={level}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
