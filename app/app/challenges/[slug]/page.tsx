import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllChallenges,
  getChallengeBySlug,
  getCategory,
  getLevel,
} from "@/lib/data";
import { loadSourceCode } from "@/lib/loadSourceCode";
import CategoryBadge from "@/components/CategoryBadge";
import LevelBadge from "@/components/LevelBadge";
import FadeUp from "@/components/FadeUp";
import ClientBrief from "@/components/challenge/ClientBrief";
import PreviewFrame from "@/components/challenge/PreviewFrame";
import SourceViewer from "@/components/challenge/SourceViewer";
import DirectionSteps from "@/components/challenge/DirectionSteps";
import Checklist from "@/components/challenge/Checklist";
import SubmissionGuide from "@/components/challenge/SubmissionGuide";
import { createHighlighter } from "shiki";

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

async function highlightCode(files: ReturnType<typeof loadSourceCode>) {
  if (!files.length) return [];
  const highlighter = await createHighlighter({
    themes: ["catppuccin-mocha"],
    langs: ["html", "css", "javascript"],
  });
  return files.map((f) => ({
    ...f,
    highlighted: highlighter.codeToHtml(f.content, {
      lang: f.language,
      theme: "catppuccin-mocha",
    }),
  }));
}

export default async function ChallengePage({
  params,
}: {
  params: { slug: string };
}) {
  const challenge = getChallengeBySlug(params.slug);
  if (!challenge) notFound();

  const category = getCategory(challenge.category)!;
  const level = getLevel(challenge.level)!;

  const demoPath = `/demo/${challenge.id}-${challenge.slug}/index.html`;

  // Load & highlight source code
  const rawFiles = loadSourceCode(challenge.id, challenge.slug);
  const highlightedFiles = await highlightCode(rawFiles);

  const hasDemo = rawFiles.length > 0;
  const hasClient = !!challenge.client;
  const hasDirection = !!challenge.direction;

  return (
    <>
      {/* ═══ 1. Hero (dark) ═══ */}
      <section className="bg-[#1D1D1F] pt-24 pb-16 md:pb-20">
        <div className="container-app">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-10">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/categories/${category.id}`}
              className="hover:text-white transition-colors"
            >
              {category.name}
            </Link>
            <span>/</span>
            <span className="text-white/80">{challenge.title}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-white/50 font-mono text-xs">{challenge.id}</span>
            <CategoryBadge name={category.name} color={category.color} icon={category.icon} size="md" variant="dark" />
            <LevelBadge name={level.name} color={level.color} variant="dark" />
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter-apple text-white mb-4 leading-[1.05]">
            {challenge.title}
          </h1>
          <p className="text-white/70 text-lg md:text-xl mb-8">{challenge.subtitle}</p>

          {/* Meta bar */}
          <div className="flex flex-wrap items-center gap-6 text-sm mb-10">
            <div className="flex items-center gap-2">
              <span className="text-white/50">想定時間</span>
              <span className="text-white font-bold">{challenge.estimatedHours}h</span>
            </div>
            <div className="w-px h-5 bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="text-white/50">技術</span>
              <span className="text-white font-bold">{challenge.techStack.join(" / ")}</span>
            </div>
          </div>

          {/* CTAs */}
          {hasDemo && (
            <div className="flex flex-wrap gap-3">
              <a
                href={demoPath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold text-sm rounded-full transition-colors"
              >
                完成形を見る
              </a>
              <a
                href="#source"
                className="px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-full border border-white/20 transition-colors"
              >
                ソースコードを見る
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ═══ 2. Client Brief (white) ═══ */}
      {hasClient && (
        <section className="py-24 md:py-32 bg-bg">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-text mb-12">
                Client Brief
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <ClientBrief client={challenge.client!} />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 3. Preview (dark) ═══ */}
      {hasDemo && (
        <section className="py-24 md:py-32 bg-[#1D1D1F]">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-white mb-12">
                Preview
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <PreviewFrame src={demoPath} title={`${challenge.title} Demo`} />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 4. Learning Points (white) ═══ */}
      <section className="py-24 md:py-32 bg-bg">
        <div className="container-app">
          <FadeUp>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-text mb-12">
              Learning Points
            </h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {challenge.learningPoints.map((point, i) => (
              <FadeUp key={i} delay={i * 60}>
                <div className="flex items-start gap-4 p-5 bg-bg2 rounded-xl border border-line">
                  <span className="w-8 h-8 rounded-full border-2 border-accent text-accent text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-text/90 text-sm leading-relaxed pt-1">{point}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 5. Direction / How to Build (dark) ═══ */}
      {hasDirection && (
        <section className="py-24 md:py-32 bg-[#1D1D1F]">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-white mb-12">
                How to Build
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <DirectionSteps steps={challenge.direction!.steps} />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 6. Source Code (white) ═══ */}
      {highlightedFiles.length > 0 && (
        <section id="source" className="py-24 md:py-32 bg-bg">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-text mb-12">
                Source Code
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <SourceViewer files={highlightedFiles} />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 7. Checklist (dark) ═══ */}
      {hasDirection && challenge.direction!.checklist.length > 0 && (
        <section className="py-24 md:py-32 bg-[#1D1D1F]">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-white mb-12">
                Self Check
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <Checklist
                challengeId={challenge.id}
                items={challenge.direction!.checklist}
              />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 8. Submission (white) ═══ */}
      {hasDirection && challenge.direction!.submission && (
        <section className="py-24 md:py-32 bg-bg">
          <div className="container-app">
            <FadeUp>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-text mb-12">
                Submit
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <SubmissionGuide
                method={challenge.direction!.submission.method}
                format={challenge.direction!.submission.format}
              />
            </FadeUp>
          </div>
        </section>
      )}

      {/* ═══ 9. Freelance Value (dark) ═══ */}
      <section className="py-24 md:py-32 bg-[#1D1D1F]">
        <div className="container-app">
          <FadeUp>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter-apple text-white mb-8">
              Freelance Value
            </h2>
          </FadeUp>
          <FadeUp delay={100}>
            <p className="text-accent font-bold text-xl md:text-2xl mb-6">
              {challenge.freelanceValue}
            </p>
          </FadeUp>
          <FadeUp delay={200}>
            <Link
              href={`/categories/${category.id}`}
              className="inline-block px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-full border border-white/20 transition-colors"
            >
              {category.name}の他の課題を見る
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
