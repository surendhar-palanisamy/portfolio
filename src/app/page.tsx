import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  EXPERIENCE,
  SITE_PROFILE,
  STACK_GROUPS,
} from "@/data/portfolio";
import {
  CopyEmailButton,
  InteractiveCard,
  LiveStatusDot,
  Reveal,
} from "@/components/MotionPrimitives";
import { SystemDiagram } from "@/components/SystemDiagram";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[720px] px-6 pt-16 sm:px-8 sm:pt-24">
      {/* Hero */}
      <Reveal>
        <section aria-labelledby="hero-heading">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5">
            <LiveStatusDot />
            <span className="font-mono text-[12px] text-[var(--color-ink-secondary)]">
              {SITE_PROFILE.availability}
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-[28px] font-semibold leading-[1.16] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[38px]"
          >
            {SITE_PROFILE.headline}
          </h1>

          <div className="mt-6 max-w-[65ch] space-y-4 text-[16px] leading-[1.65] text-[var(--color-ink-secondary)]">
            {SITE_PROFILE.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SITE_PROFILE.xUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--color-ink)] px-5 text-[14px] font-medium text-[var(--color-canvas)] hover:opacity-90"
            >
              <span>Message on X</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <CopyEmailButton email={SITE_PROFILE.email} variant="pill" />

            <a
              href={SITE_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 text-[14px] font-medium text-[var(--color-ink)] hover:bg-[var(--color-subtle)]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-ink-tertiary)]" />
            </a>
          </div>
        </section>
      </Reveal>

      {/* Selected Work */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="mt-24 scroll-mt-24"
      >
        <Reveal>
          <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border)] pb-4">
            <h2
              id="work-heading"
              className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]"
            >
              SELECTED WORK
            </h2>
            <span className="font-mono text-[12px] text-[var(--color-ink-tertiary)] tabular-nums">
              03 systems
            </span>
          </div>
        </Reveal>

        <div className="mt-8 space-y-8">
          {CASE_STUDIES.map((study, idx) => (
            <Reveal key={study.slug} delay={idx * 0.05}>
              <InteractiveCard className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[0_1px_2px_rgba(17,17,19,0.03)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[12px] text-[var(--color-accent)]">
                    {study.category}
                  </span>
                  <span className="font-mono text-[12px] text-[var(--color-ink-tertiary)] tabular-nums">
                    {study.period}
                  </span>
                </div>

                <h3 className="mt-2 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--color-ink)]">
                  <Link
                    href={`/work/${study.slug}`}
                    className="hover:text-[var(--color-accent)]"
                  >
                    {study.title}
                  </Link>
                </h3>

                <p className="mt-2 text-[15px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {study.summary}
                </p>

                <div className="mt-5">
                  <SystemDiagram nodes={study.nodes} interactive compact />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {study.stack.slice(0, 4).map((item) => (
                      <span
                        key={item}
                        className="rounded-[var(--radius-sm)] bg-[var(--color-subtle)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/work/${study.slug}`}
                    className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--color-accent)] hover:underline"
                  >
                    <span>Read breakdown</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </InteractiveCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Technical Stack */}
      <section
        id="stack"
        aria-labelledby="stack-heading"
        className="mt-24 scroll-mt-24"
      >
        <Reveal>
          <div className="border-b border-[var(--color-border)] pb-4">
            <h2
              id="stack-heading"
              className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]"
            >
              CORE STACK
            </h2>
          </div>

          <div className="mt-6 divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.area}
                className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
              >
                <div className="font-mono text-[12px] font-medium text-[var(--color-ink)]">
                  {group.area}
                </div>
                <div className="text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {group.items}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Experience */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="mt-24 scroll-mt-24"
      >
        <Reveal>
          <div className="border-b border-[var(--color-border)] pb-4">
            <h2
              id="experience-heading"
              className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]"
            >
              EXPERIENCE
            </h2>
          </div>

          <ol className="mt-6 divide-y divide-[var(--color-border)]">
            {EXPERIENCE.map((item) => (
              <li
                key={`${item.period}-${item.role}`}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <div className="font-mono text-[13px] text-[var(--color-ink-tertiary)] tabular-nums">
                  {item.period}
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[var(--color-ink)]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-[12px] text-[var(--color-ink-tertiary)]">
                      {item.context}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
    </div>
  );
}
