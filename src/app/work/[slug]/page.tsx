import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/portfolio";
import { Reveal } from "@/components/MotionPrimitives";
import { SystemDiagram } from "@/components/SystemDiagram";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) notFound();

  const study = CASE_STUDIES[currentIndex];
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <article className="mx-auto max-w-[720px] px-6 pt-12 sm:px-8 sm:pt-16">
      <Reveal>
        <Link
          href="/#work"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[13px] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All work</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[12px] text-[var(--color-accent)]">
            {study.category}
          </span>
          <span className="font-mono text-[12px] text-[var(--color-ink-tertiary)] tabular-nums">
            {study.period}
          </span>
        </div>

        <h1 className="mt-3 text-[28px] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[36px]">
          {study.title}
        </h1>

        <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
          {study.summary}
        </p>

        <div className="mt-8">
          <SystemDiagram nodes={study.nodes} interactive />
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <section className="mt-12 space-y-10">
          <div>
            <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
              THE PROBLEM
            </h2>
            <p className="mt-3 text-[16px] leading-[1.68] text-[var(--color-ink-secondary)]">
              {study.problem}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
              WHAT I BUILT
            </h2>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
              {study.whatIBuilt.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-ink-tertiary)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
              KEY ENGINEERING DECISIONS
            </h2>
            <div className="mt-4 space-y-4">
              {study.decisions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
              STACK USED
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[12px] text-[var(--color-ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <div className="mt-16 border-t border-[var(--color-border)] pt-8">
        <Link
          href={`/work/${nextStudy.slug}`}
          className="group flex min-h-[56px] items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 hover:border-[var(--color-border-strong)]"
        >
          <div>
            <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)]">
              NEXT CASE STUDY
            </span>
            <p className="mt-0.5 text-[15px] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)]">
              {nextStudy.title}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-ink-tertiary)] group-hover:text-[var(--color-accent)]" />
        </Link>
      </div>
    </article>
  );
}
