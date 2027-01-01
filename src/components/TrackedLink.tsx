"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import Link from "next/link";
import {
  type PortfolioCtaSection,
  trackPortfolioCtaClick,
} from "@/lib/analytics";

interface TrackedLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  label: string;
  section: PortfolioCtaSection;
  external?: boolean;
  children: ReactNode;
}

function isExternalHref(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:")
  );
}

export function TrackedLink({
  href,
  label,
  section,
  external,
  onClick,
  children,
  ...rest
}: TrackedLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackPortfolioCtaClick({ label, href, section });
    onClick?.(event);
  };

  if (external || isExternalHref(href) || rest.download !== undefined) {
    return (
      <a href={href} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
