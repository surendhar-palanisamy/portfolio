import posthog from "posthog-js";

export const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";

export type PortfolioCtaSection =
  | "header"
  | "hero_status"
  | "work_grid"
  | "case_study"
  | "footer";

export interface PortfolioCtaEvent {
  label: string;
  href: string;
  section: PortfolioCtaSection;
}

let isInitialized = false;

export function getPostHogKey(): string | null {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
  return key ? key : null;
}

export function getPostHogHost(): string {
  const raw = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim().replace(/\/+$/, "");
  if (raw && /^https?:\/\//.test(raw)) {
    return raw;
  }
  return DEFAULT_POSTHOG_HOST;
}

export function getPostHogUiHost(ingestHost: string): string {
  if (ingestHost.includes("://eu.")) {
    return "https://eu.posthog.com";
  }
  if (
    ingestHost.includes("://us.") ||
    ingestHost.includes("://app.posthog.com")
  ) {
    return "https://us.posthog.com";
  }
  return ingestHost;
}

export function initPostHog(): boolean {
  if (typeof window === "undefined") return false;
  if (isInitialized) return true;

  const key = getPostHogKey();
  if (!key) return false;

  const ingestHost = getPostHogHost();

  posthog.init(key, {
    api_host: "/ingest",
    ui_host: getPostHogUiHost(ingestHost),
    defaults: "2026-01-30",
    person_profiles: "identified_only",
    capture_pageview: "history_change",
    capture_pageleave: true,
    save_referrer: true,
    save_campaign_params: true,
    custom_campaign_params: ["ref"],
  });

  isInitialized = true;
  return true;
}

export function trackPortfolioCtaClick(event: PortfolioCtaEvent): void {
  if (typeof window === "undefined") return;
  if (!isInitialized && !initPostHog()) return;

  posthog.capture("portfolio_cta_clicked", {
    label: event.label,
    href: event.href,
    section: event.section,
  });
}
