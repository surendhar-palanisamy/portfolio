"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SITE_PROFILE } from "@/data/portfolio";
import { SPRING_CRISP } from "./MotionPrimitives";

const NAV_ITEMS = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
];

export function SiteHeader() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 font-[var(--font-display)] text-[15px] font-semibold tracking-[-0.02em] text-[var(--color-ink)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] bg-[var(--color-ink)] font-mono text-[12px] font-semibold text-[var(--color-canvas)]">
            S
          </span>
          <span className="sm:hidden">{SITE_PROFILE.shortName}</span>
          <span className="hidden sm:inline">{SITE_PROFILE.name}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-1"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHovered(item.href)}
              className="relative inline-flex min-h-[44px] items-center px-3 text-[14px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
            >
              {hovered === item.href && (
                <motion.span
                  layoutId="bento-nav-pill"
                  transition={SPRING_CRISP}
                  className="absolute inset-x-0 inset-y-2 -z-10 rounded-[var(--radius-sm)] bg-[var(--color-well)]"
                />
              )}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
