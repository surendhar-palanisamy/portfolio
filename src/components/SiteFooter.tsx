import { ArrowUpRight } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { CopyEmailButton } from "./MotionPrimitives";
import { TrackedLink } from "./TrackedLink";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-[var(--font-display)] text-[14px] font-semibold text-[var(--color-ink)]">
            {SITE_PROFILE.name}
          </p>
          <p className="mt-0.5 font-mono text-[12px] text-[var(--color-ink-tertiary)]">
            {SITE_PROFILE.location} · {SITE_PROFILE.timezone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:flex-nowrap">
          <TrackedLink
            href={SITE_PROFILE.xUrl}
            label="X"
            section="footer"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-[14px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
          >
            <span>X</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-ink-tertiary)]" />
          </TrackedLink>
          <TrackedLink
            href={SITE_PROFILE.githubUrl}
            label="GitHub"
            section="footer"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1 text-[14px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-ink-tertiary)]" />
          </TrackedLink>
          <CopyEmailButton
            email={SITE_PROFILE.email}
            variant="inline"
            section="footer"
          />
        </div>
      </div>
    </footer>
  );
}
