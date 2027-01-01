import { ArrowRight } from "lucide-react";
import {
  CASE_STUDIES,
  EXPERIENCE,
  SITE_PROFILE,
  STACK_GROUPS,
} from "@/data/portfolio";
import { InteractiveCard, Reveal } from "@/components/MotionPrimitives";
import { TrackedLink } from "@/components/TrackedLink";
import {
  ModalGpuPlayground,
  SchemaCrawlerPlayground,
  StatusTile,
  VideoStreamPlayground,
} from "@/components/BentoPlaygrounds";

export default function HomePage() {
  const [gpuStudy, videoStudy, aiStudy] = CASE_STUDIES;

  return (
    <div className="mx-auto max-w-[1040px] px-5 pt-8 sm:px-8 sm:pt-12">
      {/* Row 1: Asymmetric 8 + 4 Hero & Live Status Bento */}
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 gap-4 lg:grid-cols-12"
      >
        <Reveal className="lg:col-span-8">
          <div className="bento-tile flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--color-accent)]">
                VIDEO · SERVERLESS GPU · FULL-STACK AI
              </span>
              <h1
                id="hero-heading"
                className="mt-4 font-[var(--font-display)] text-[28px] font-semibold leading-[1.14] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[40px]"
              >
                {SITE_PROFILE.headline}
              </h1>
              <div className="mt-5 max-w-[60ch] space-y-3 text-[15px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {SITE_PROFILE.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--color-border)] pt-5">
              {[
                "WebRTC & GStreamer",
                "Modal GPUs",
                "Tauri / Rust",
                "Python & Next.js",
                "Self-Evolving Agents",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--color-well)] px-3 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="lg:col-span-4">
          <StatusTile />
        </Reveal>
      </section>

      {/* Row 2 & 3: Selected Work — Asymmetric 12-col Hero Project + 6/6 Interactive Pair */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="mt-8 scroll-mt-24 space-y-4"
      >
        <Reveal delay={0.08}>
          <div className="flex items-baseline justify-between px-1">
            <h2
              id="work-heading"
              className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]"
            >
              INTERACTIVE CASE STUDIES
            </h2>
            <span className="font-mono text-[12px] text-[var(--color-ink-tertiary)]">
              Click any toggle or stage
            </span>
          </div>
        </Reveal>

        {/* Featured 12-col Bento Tile: Modal Serverless GPU + Tauri */}
        <Reveal delay={0.1}>
          <InteractiveCard className="bento-tile p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--color-accent)]">
                    {gpuStudy.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)] tabular-nums">
                    {gpuStudy.period}
                  </span>
                </div>

                <h3 className="mt-3 font-[var(--font-display)] text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--color-ink)]">
                  <TrackedLink
                    href={`/work/${gpuStudy.slug}`}
                    label={gpuStudy.shortLabel}
                    section="work_grid"
                    className="hover:text-[var(--color-accent)]"
                  >
                    {gpuStudy.title}
                  </TrackedLink>
                </h3>

                <p className="mt-3 text-[14px] leading-[1.65] text-[var(--color-ink-secondary)]">
                  {gpuStudy.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {gpuStudy.stack.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-[var(--radius-sm)] bg-[var(--color-well)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <TrackedLink
                  href={`/work/${gpuStudy.slug}`}
                  label={`${gpuStudy.shortLabel} breakdown`}
                  section="work_grid"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  <span>Read full breakdown</span>
                  <ArrowRight className="h-4 w-4" />
                </TrackedLink>
              </div>

              <div className="lg:col-span-7">
                <ModalGpuPlayground />
              </div>
            </div>
          </InteractiveCard>
        </Reveal>

        {/* Paired 6 + 6 Bento Row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal delay={0.13} className="lg:col-span-6">
            <InteractiveCard className="bento-tile flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--color-warm)]">
                    {videoStudy.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)] tabular-nums">
                    {videoStudy.period}
                  </span>
                </div>

                <h3 className="mt-2.5 font-[var(--font-display)] text-[20px] font-semibold leading-[1.28] tracking-[-0.02em] text-[var(--color-ink)]">
                  <TrackedLink
                    href={`/work/${videoStudy.slug}`}
                    label={videoStudy.shortLabel}
                    section="work_grid"
                    className="hover:text-[var(--color-accent)]"
                  >
                    {videoStudy.title}
                  </TrackedLink>
                </h3>

                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {videoStudy.summary}
                </p>

                <div className="mt-5">
                  <VideoStreamPlayground />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {videoStudy.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-[var(--radius-sm)] bg-[var(--color-well)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <TrackedLink
                  href={`/work/${videoStudy.slug}`}
                  label={`${videoStudy.shortLabel} breakdown`}
                  section="work_grid"
                  className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  <span>Breakdown</span>
                  <ArrowRight className="h-4 w-4" />
                </TrackedLink>
              </div>
            </InteractiveCard>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-6">
            <InteractiveCard className="bento-tile flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[var(--color-accent)]">
                    {aiStudy.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)] tabular-nums">
                    {aiStudy.period}
                  </span>
                </div>

                <h3 className="mt-2.5 font-[var(--font-display)] text-[20px] font-semibold leading-[1.28] tracking-[-0.02em] text-[var(--color-ink)]">
                  <TrackedLink
                    href={`/work/${aiStudy.slug}`}
                    label={aiStudy.shortLabel}
                    section="work_grid"
                    className="hover:text-[var(--color-accent)]"
                  >
                    {aiStudy.title}
                  </TrackedLink>
                </h3>

                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {aiStudy.summary}
                </p>

                <div className="mt-5">
                  <SchemaCrawlerPlayground />
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {aiStudy.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-[var(--radius-sm)] bg-[var(--color-well)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <TrackedLink
                  href={`/work/${aiStudy.slug}`}
                  label={`${aiStudy.shortLabel} breakdown`}
                  section="work_grid"
                  className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[14px] font-medium text-[var(--color-accent)] hover:underline"
                >
                  <span>Breakdown</span>
                  <ArrowRight className="h-4 w-4" />
                </TrackedLink>
              </div>
            </InteractiveCard>
          </Reveal>
        </div>
      </section>

      {/* Row 4: Asymmetric 5 + 7 Stack & Experience Bento */}
      <section className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Reveal delay={0.18} className="lg:col-span-5">
          <div
            id="stack"
            className="bento-tile flex h-full scroll-mt-24 flex-col justify-between p-6"
          >
            <div>
              <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
                CORE STACK
              </h2>
              <div className="mt-5 space-y-5">
                {STACK_GROUPS.map((group) => (
                  <div key={group.area}>
                    <h3 className="font-mono text-[12px] font-medium text-[var(--color-ink)]">
                      {group.area}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-7">
          <div
            id="experience"
            className="bento-tile h-full scroll-mt-24 p-6"
          >
            <h2 className="font-mono text-[12px] font-medium tracking-[0.06em] text-[var(--color-ink-tertiary)]">
              EXPERIENCE
            </h2>
            <ol className="mt-4 divide-y divide-[var(--color-border)]">
              {EXPERIENCE.map((item) => (
                <li
                  key={`${item.period}-${item.role}`}
                  className="grid grid-cols-1 gap-1.5 py-4 first:pt-2 last:pb-0 sm:grid-cols-[124px_1fr] sm:gap-4"
                >
                  <div className="font-mono text-[12px] text-[var(--color-ink-tertiary)] tabular-nums">
                    {item.period}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-[var(--font-display)] text-[15px] font-semibold text-[var(--color-ink)]">
                        {item.role}
                      </h3>
                      <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)]">
                        {item.context}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[var(--color-ink-secondary)]">
                      {item.note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
