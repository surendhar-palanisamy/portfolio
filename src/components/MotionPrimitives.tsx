"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import {
  type PortfolioCtaSection,
  trackPortfolioCtaClick,
} from "@/lib/analytics";

export const SPRING_CRISP = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.75,
};

export const EASE_OUT_APPLE = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={SPRING_CRISP}>
      {children}
    </MotionConfig>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay, ease: EASE_OUT_APPLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function InteractiveCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.994 }}
      transition={SPRING_CRISP}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LiveStatusDot() {
  return (
    <span className="relative inline-flex h-2 w-2 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-live)]"
        animate={{ scale: [1, 1.9, 1], opacity: [0.45, 0, 0.45] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-live)]" />
    </span>
  );
}

export function CopyEmailButton({
  email,
  variant = "pill",
  section = "footer",
}: {
  email: string;
  variant?: "pill" | "inline";
  section?: PortfolioCtaSection;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    trackPortfolioCtaClick({
      label: "Copy email",
      href: `mailto:${email}`,
      section,
    });
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  const baseClasses =
    variant === "pill"
      ? "inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-[13px] font-medium text-[var(--color-ink)] shadow-[0_1px_2px_rgba(17,17,19,0.04)] cursor-pointer"
      : "inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer";

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_CRISP}
      className={baseClasses}
      aria-label={`Copy email address ${email}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT_APPLE }}
            className="inline-flex items-center gap-1.5 text-[var(--color-live)]"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Copied email</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT_APPLE }}
            className="inline-flex items-center gap-1.5"
          >
            <Copy className="h-3.5 w-3.5 text-[var(--color-ink-tertiary)]" />
            <span>{variant === "pill" ? "Copy email" : email}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
