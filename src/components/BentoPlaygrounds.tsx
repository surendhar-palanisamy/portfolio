"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, Cpu, Radio, Sparkles, Terminal } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { trackPortfolioCtaClick } from "@/lib/analytics";
import {
  CopyEmailButton,
  EASE_OUT_APPLE,
  LiveStatusDot,
  SPRING_CRISP,
} from "./MotionPrimitives";

/* -------------------------------------------------------------------------- */
/* 1. Live Status & Chennai Time Bento Tile                                   */
/* -------------------------------------------------------------------------- */

export function StatusTile() {
  const [istTime, setIstTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const formatIst = () => {
      const now = new Date();
      return (
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(now) + " IST"
      );
    };
    setIstTime(formatIst());
    const id = window.setInterval(() => setIstTime(formatIst()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="bento-tile flex h-full flex-col justify-between p-6">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-well)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-ink)]">
            <LiveStatusDot />
            <span>Available</span>
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--color-ink-tertiary)] tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            <span>{istTime}</span>
          </span>
        </div>

        <p className="mt-5 font-[var(--font-display)] text-[17px] font-semibold leading-[1.35] tracking-[-0.02em] text-[var(--color-ink)]">
          Remote roles & scoped engineering sprints.
        </p>
        <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-ink-secondary)]">
          Chennai, India. Async-friendly with daily overlap across US, EU, and
          AU teams.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <motion.a
          href={SITE_PROFILE.xUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            trackPortfolioCtaClick({
              label: "Message on X",
              href: SITE_PROFILE.xUrl,
              section: "hero_status",
            })
          }
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={SPRING_CRISP}
          className="inline-flex min-h-[44px] w-full items-center justify-between rounded-[var(--radius-md)] bg-[var(--color-ink)] px-4 text-[14px] font-medium text-[var(--color-canvas)]"
        >
          <span>Message on X ({SITE_PROFILE.xHandle})</span>
          <ArrowUpRight className="h-4 w-4" />
        </motion.a>

        <div className="grid grid-cols-2 gap-2">
          <CopyEmailButton
            email={SITE_PROFILE.email}
            variant="pill"
            section="hero_status"
          />
          <motion.a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              trackPortfolioCtaClick({
                label: "GitHub",
                href: SITE_PROFILE.githubUrl,
                section: "hero_status",
              })
            }
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={SPRING_CRISP}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 text-[14px] font-medium text-[var(--color-ink)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-ink-tertiary)]" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Interactive Widget: Always-On GPU vs Modal Serverless + Tauri Uploader  */
/* -------------------------------------------------------------------------- */

const GPU_SLOTS = [
  { label: "Floor 1", active: true, alwaysOn: 100, modal: 86 },
  { label: "Floor 2", active: true, alwaysOn: 100, modal: 92 },
  { label: "Idle", active: false, alwaysOn: 100, modal: 6 },
  { label: "Idle", active: false, alwaysOn: 100, modal: 6 },
  { label: "Floor 3", active: true, alwaysOn: 100, modal: 78 },
  { label: "Idle", active: false, alwaysOn: 100, modal: 6 },
];

export function ModalGpuPlayground() {
  const [mode, setMode] = useState<"serverless" | "monolith">("serverless");
  const isServerless = mode === "serverless";

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-well)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--color-ink-secondary)]">
          <Cpu className="h-3.5 w-3.5 text-[var(--color-accent)]" />
          <span>INTERACTIVE ARCHITECTURE</span>
        </div>

        {/* Segmented spring pill control */}
        <div
          role="tablist"
          aria-label="GPU architecture comparison"
          className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1"
        >
          {(
            [
              { id: "monolith", label: "Always-on" },
              { id: "serverless", label: "Modal + Tauri" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`relative min-h-[34px] cursor-pointer whitespace-nowrap rounded-full px-3 text-[12px] font-medium ${
                  active
                    ? "text-[var(--color-canvas)]"
                    : "text-[var(--color-ink-secondary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gpu-mode-pill"
                    transition={SPRING_CRISP}
                    className="absolute inset-0 rounded-full bg-[var(--color-ink)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile 6-slot GPU billing bars */}
      <div className="mt-4 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)]">
            GPU COMPUTE BILLED ACROSS WORKLOAD
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mode}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: EASE_OUT_APPLE }}
              className={`font-mono text-[11px] font-medium ${
                isServerless
                  ? "text-[var(--color-live)]"
                  : "text-[var(--color-warm)]"
              }`}
            >
              {isServerless
                ? "Pay-per-inference · 0 idle spend"
                : "Billed 100% during idle gaps"}
            </motion.span>
          </AnimatePresence>
        </div>

        <div className="mt-4 grid h-24 grid-cols-6 items-end gap-2 sm:gap-3">
          {GPU_SLOTS.map((slot, i) => {
            const heightPct = isServerless ? slot.modal : slot.alwaysOn;
            const isIdleWaste = !isServerless && !slot.active;
            const isZeroIdle = isServerless && !slot.active;
            return (
              <div key={`${slot.label}-${i}`} className="flex h-full flex-col justify-end gap-1.5">
                <div className="relative flex h-full items-end overflow-hidden rounded-[6px] bg-[var(--color-well)] p-1">
                  <motion.div
                    className={`w-full rounded-[4px] ${
                      isIdleWaste
                        ? "bg-[var(--color-warm)]/65"
                        : isZeroIdle
                          ? "bg-[var(--color-border-strong)]"
                          : "bg-[var(--color-accent)]"
                    }`}
                    animate={{ height: `${heightPct}%` }}
                    transition={SPRING_CRISP}
                  />
                </div>
                <span className="text-center font-mono text-[10px] text-[var(--color-ink-tertiary)]">
                  {slot.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Operator workflow comparison row */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-ink-tertiary)]">
            <Terminal className="h-3.5 w-3.5" />
            <span>OPERATOR INGEST</span>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mode}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.18, ease: EASE_OUT_APPLE }}
              className="text-[13px] font-medium text-[var(--color-ink)]"
            >
              {isServerless
                ? "Tauri (.dmg / .exe) app → Modal volume → LabelMe boundary editor"
                : "Manual SSH to GPU box → copy 360° video → trigger monolith script"}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Widget: WebRTC / GStreamer / Kinesis Stream Inspector       */
/* -------------------------------------------------------------------------- */

const STREAM_PATHS = {
  webrtc: {
    label: "WebRTC",
    stages: [
      { name: "Flutter Cam", note: "Live indoor frames captured on mobile device." },
      { name: "WebRTC", note: "Low-latency peer transport to FastAPI signaling." },
      { name: "Modal CV", note: "Serverless GPU runs real-time localization." },
      { name: "Guidance", note: "Returns spoken/navigation cues with low lag." },
    ],
  },
  kvs: {
    label: "Kinesis + GStreamer",
    stages: [
      { name: "Live Camera", note: "Continuous video feed pushed from edge camera." },
      { name: "AWS Kinesis", note: "Durable cloud video stream ingestion layer." },
      { name: "GStreamer", note: "Decodes and frames video pipeline cleanly." },
      { name: "FastAPI / CV", note: "Routes frames to vision models & storage." },
    ],
  },
} as const;

export function VideoStreamPlayground() {
  const [transport, setTransport] = useState<"webrtc" | "kvs">("webrtc");
  const [stageIdx, setStageIdx] = useState(0);
  const current = STREAM_PATHS[transport];
  const activeStage = current.stages[stageIdx] ?? current.stages[0];

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-well)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--color-ink-secondary)]">
          <Radio className="h-3.5 w-3.5 text-[var(--color-warm)]" />
          <span>PIPELINE TRACE</span>
        </span>
        <div className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5">
          {(["webrtc", "kvs"] as const).map((key) => {
            const active = transport === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTransport(key);
                  setStageIdx(0);
                }}
                className={`relative min-h-[30px] cursor-pointer rounded-full px-2.5 text-[11px] font-medium ${
                  active
                    ? "text-[var(--color-canvas)]"
                    : "text-[var(--color-ink-secondary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="stream-transport-pill"
                    transition={SPRING_CRISP}
                    className="absolute inset-0 rounded-full bg-[var(--color-ink)]"
                  />
                )}
                <span className="relative z-10">{STREAM_PATHS[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {current.stages.map((stage, i) => {
          const selected = i === stageIdx;
          return (
            <motion.button
              key={`${transport}-${stage.name}`}
              type="button"
              onClick={() => setStageIdx(i)}
              onMouseEnter={() => setStageIdx(i)}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_CRISP}
              className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-[var(--radius-sm)] border px-3 py-2 text-left ${
                selected
                  ? "border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[0_1px_2px_rgba(29,78,216,0.12)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <div>
                <span className="block font-mono text-[10px] text-[var(--color-ink-tertiary)] tabular-nums">
                  0{i + 1}
                </span>
                <span className="text-[12px] font-semibold text-[var(--color-ink)]">
                  {stage.name}
                </span>
              </div>
              {selected && (
                <motion.span
                  layoutId="stream-active-dot"
                  transition={SPRING_CRISP}
                  className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-3 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`${transport}-${stageIdx}`}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16, ease: EASE_OUT_APPLE }}
            className="text-[12px] leading-relaxed text-[var(--color-ink-secondary)]"
          >
            <span className="font-mono font-medium text-[var(--color-ink)]">
              {activeStage.name}:
            </span>{" "}
            {activeStage.note}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Interactive Widget: Schema-Inferring LLM Crawler Morph                  */
/* -------------------------------------------------------------------------- */

const CRAWLER_VIEWS = {
  html: {
    label: "Raw DOM",
    caption: "First visit rendered in Playwright — unstandardized vendor markup.",
    code: `<div class="lot-card">
  <span class="meta">4yo · Bay · 168cm</span>
  <b class="bid">€14,500</b>
</div>`,
  },
  schema: {
    label: "Schema",
    caption: "Gemini Flash infers CSS selectors once and caches per site.",
    code: `{
  "age": ".lot-card .meta -> split[0]",
  "color": ".lot-card .meta -> split[1]",
  "price": ".lot-card .bid -> eur"
}`,
  },
  json: {
    label: "JSON Row",
    caption: "7-day scheduled cycles extract deterministically into Postgres.",
    code: `{
  "age_years": 4,
  "color": "Bay",
  "bid_eur": 14500,
  "validated": true
}`,
  },
} as const;

export function SchemaCrawlerPlayground() {
  const [step, setStep] = useState<"html" | "schema" | "json">("schema");
  const view = CRAWLER_VIEWS[step];

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-well)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--color-ink-secondary)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)]" />
          <span>SCHEMA INFERENCE</span>
        </span>

        <div className="inline-flex rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5">
          {(["html", "schema", "json"] as const).map((key) => {
            const active = step === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStep(key)}
                className={`relative min-h-[30px] cursor-pointer rounded-full px-2.5 text-[11px] font-medium ${
                  active
                    ? "text-[var(--color-canvas)]"
                    : "text-[var(--color-ink-secondary)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="crawler-step-pill"
                    transition={SPRING_CRISP}
                    className="absolute inset-0 rounded-full bg-[var(--color-ink)]"
                  />
                )}
                <span className="relative z-10">{CRAWLER_VIEWS[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT_APPLE }}
          >
            <pre className="overflow-x-auto font-mono text-[11px] leading-[1.6] text-[var(--color-ink)]">
              <code>{view.code}</code>
            </pre>
            <p className="mt-2.5 border-t border-[var(--color-border)] pt-2 text-[12px] text-[var(--color-ink-secondary)]">
              {view.caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
