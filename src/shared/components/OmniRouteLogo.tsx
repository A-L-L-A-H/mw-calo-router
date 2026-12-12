"use client";

// Deep import of the brand module only: the package barrel pulls all 73 kit files (Radix,
// charts…) into every importer of the logo — Sidebar, landing, login, error pages.
import { CaloLockup, CaloMark } from "@omniroute/ui-kit/calo-brand";
import { cn } from "@/shared/utils/cn";

type OmniRouteLogoProps = { size?: number; className?: string };

/** Product glyph (a torn ticket with a route line) from the Calo brand system — inline SVG, basePath-safe. */
export default function OmniRouteLogo({ size = 20, className = "" }: OmniRouteLogoProps) {
  return (
    <CaloMark
      width={size}
      height={size}
      // The kit's `.ci-calo-mark { width: 1em; height: 1em }` beats SVG presentation
      // attributes; inline style is what actually sizes the glyph in a browser.
      style={{ width: size, height: size }}
      aria-hidden="true"
      className={cn(className)}
      suppressHydrationWarning
    />
  );
}

interface OmniRouteLockupProps {
  name?: string | null;
  logoSrc?: string | null;
  className?: string;
}

/** Full Calo lockup; white-label operators get their own name/logo instead. */
export function OmniRouteLockup({ name, logoSrc, className }: OmniRouteLockupProps) {
  return <CaloLockup name={name} logoSrc={logoSrc} className={className} />;
}
