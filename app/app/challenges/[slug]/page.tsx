import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllChallenges,
  getChallengeBySlug,
  getCategory,
  getLevel,
} from "@/lib/data";
import CategoryBadge from "@/components/CategoryBadge";
import LevelBadge from "@/components/LevelBadge";

export function generateStaticParams() {
  return getAllChallenges().map((ch) => ({ slug: ch.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const challenge = getChallengeBySlug(params.slug);
  if (!challenge) return {};
  return {
    title: `${challenge.id} ${challenge.title} — NWA Coding Lab`,
    description: challenge.description,
  };
}

export default function ChallengePage({
  params,
}: {
  params: { slug: string };
}) {
  const challenge = getChallengeBySlug(params.slug);
  if (!challenge) notFound();

  const category = getCategory(challenge.category)!;
  const level = getLevel(challenge.level)!;

  const hasDemo = challenge.id === "F01";

  return (
    <div className="pt-24 pb-20">
      <div className="container-app">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-muted mb-10">
          <Link href="/" className="hover:text-text transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/categories/${category.id}`}
            className="hover:text-text transition-colors"
          >
            {category.name}
          </Link>
          <span>/</span>
          <span className="text-text">{challenge.title}</span>
        </nav>

        {/* Header */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-muted font-mono text-xs">
              {challenge.id}
            </span>
            <CategoryBadge
              name={category.name}
              color={category.color}
              icon={category.icon}
              size="md"
            />
            <LevelBadge name={level.name} color={level.color} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter-apple mb-3 leading-[1.05]">
            {challenge.title}
          </h1>
          <p className="text-muted text-lg">{challenge.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main */}
          <div className="lg:col-span-2 space-y-14">
            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight-apple mb-4">
                Overview
              </h2>
              <p className="text-muted leading-relaxed">
                {challenge.description}
              </p>
            </section>

            {/* Learning Points */}
            <section>
              <h2 className="text-2xl font-bold tracking-tight-apple mb-6">
                Learning Points
              </h2>
              <ul className="space-y-4">
                {challenge.learningPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-accent text-accent text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-muted leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Demo iframe */}
            {hasDemo && (
              <section>
                <h2 className="text-2xl font-bold tracking-tight-apple mb-6">
                  Demo Preview
                </h2>
                <div className="relative border border-line rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-bg2 border-b border-line">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
                    <span className="text-[11px] text-muted ml-2 font-mono">
                      /demo/{challenge.id}-{challenge.slug}/
                    </span>
                  </div>
                  <iframe
                    src={`/demo/${challenge.id}-${challenge.slug}/index.html`}
                    className="w-full h-[600px] bg-white"
                    title={`${challenge.title} Demo`}
                  />
                </div>
              </section>
            )}

            {/* Freelance Value */}
            <section className="bg-bg2 rounded-2xl p-8">
              <h2 className="text-2xl font-bold tracking-tight-apple mb-3">
                Freelance Value
              </h2>
              <p className="text-accent font-semibold text-lg">
                {challenge.freelanceValue}
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-bg2 rounded-2xl p-7 space-y-6 sticky top-20">
              <div>
                <p className="text-muted text-[11px] uppercase tracking-wider mb-1">
                  想定学習時間
                </p>
                <p className="text-4xl font-bold tracking-tighter-apple text-text">
                  {challenge.estimatedHours}
                  <span className="text-lg font-medium ml-1">hours</span>
                </p>
              </div>

              <div className="border-t border-line pt-5">
                <p className="text-muted text-[11px] uppercase tracking-wider mb-2">
                  技術スタック
                </p>
                <div className="flex flex-wrap gap-2">
                  {challenge.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-bg border border-line rounded-full text-sm text-text"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-line pt-5">
                <p className="text-muted text-[11px] uppercase tracking-wider mb-2">
                  難易度
                </p>
                <LevelBadge name={level.name} color={level.color} />
              </div>

              <div className="border-t border-line pt-5">
                <p className="text-muted text-[11px] uppercase tracking-wider mb-2">
                  カテゴリ
                </p>
                <CategoryBadge
                  name={category.name}
                  color={category.color}
                  icon={category.icon}
                  size="md"
                />
              </div>

              {hasDemo && (
                <a
                  href={`/demo/${challenge.id}-${challenge.slug}/index.html`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 bg-accent hover:bg-accent-hover text-white font-semibold text-sm rounded-full transition-colors"
                >
                  デモを別タブで開く
                </a>
              )}

              <Link
                href={`/categories/${category.id}`}
                className="block w-full text-center py-3 bg-text hover:bg-text/90 text-white font-semibold text-sm rounded-full transition-colors"
              >
                {category.name}の他の課題を見る
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
