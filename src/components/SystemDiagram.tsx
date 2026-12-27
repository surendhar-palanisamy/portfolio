"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { DiagramNode } from "@/data/portfolio";
import { EASE_OUT_APPLE, SPRING_CRISP } from "./MotionPrimitives";

export function SystemDiagram({
  nodes,
  interactive = true,
  compact = false,
}: {
  nodes: DiagramNode[];
  interactive?: boolean;
  compact?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const diagramId = useId();
  const activeNode = nodes[activeIndex] ?? nodes[0];

  return (
    <div
      className={`rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)] ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--color-ink-tertiary)]">
          SYSTEM FLOW
        </span>
        {interactive && (
          <span className="font-mono text-[11px] text-[var(--color-ink-tertiary)]">
            Select a stage
          </span>
        )}
      </div>

      {/* Responsive node chain with Motion-driven active highlight & signal pulse */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {nodes.map((node, index) => {
          const isActive = interactive && index === activeIndex;
          return (
            <div key={node.id} className="relative flex items-center">
              <motion.button
                type="button"
                disabled={!interactive}
                onClick={() => interactive && setActiveIndex(index)}
                onMouseEnter={() => interactive && setActiveIndex(index)}
                whileHover={interactive ? { y: -1 } : undefined}
                whileTap={interactive ? { scale: 0.98 } : undefined}
                transition={SPRING_CRISP}
                className={`relative flex w-full min-h-[56px] flex-col items-start justify-center rounded-[var(--radius-sm)] border px-3 py-2 text-left ${
                  interactive ? "cursor-pointer" : "cursor-default"
                } ${
                  isActive
                    ? "border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[0_1px_3px_rgba(0,102,204,0.12)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="font-mono text-[10px] text-[var(--color-ink-tertiary)] tabular-nums">
                    0{index + 1}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId={`diagram-dot-${diagramId}`}
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                      transition={SPRING_CRISP}
                    />
                  )}
                </div>
                <span className="mt-0.5 text-[13px] font-semibold leading-tight text-[var(--color-ink)]">
                  {node.label}
                </span>
                <span className="text-[11px] leading-tight text-[var(--color-ink-tertiary)]">
                  {node.sublabel}
                </span>
              </motion.button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:flex sm:w-3 sm:shrink-0 sm:items-center sm:justify-center"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M1 6H10M10 6L7 3M10 6L7 9"
                      stroke="rgba(17,17,19,0.28)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Motion-driven signal bar + stage detail */}
      {interactive && activeNode && (
        <div className="mt-4 border-t border-[var(--color-border)] pt-3">
          <div className="relative mb-2.5 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-subtle)]">
            <motion.div
              className="absolute top-0 bottom-0 rounded-full bg-[var(--color-accent)]"
              animate={{
                left: `${(activeIndex / nodes.length) * 100}%`,
                width: `${100 / nodes.length}%`,
              }}
              transition={SPRING_CRISP}
            />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT_APPLE }}
              className="text-[13px] leading-relaxed text-[var(--color-ink-secondary)]"
            >
              <span className="font-mono text-[12px] font-medium text-[var(--color-ink)]">
                {activeNode.label}:
              </span>{" "}
              {activeNode.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
