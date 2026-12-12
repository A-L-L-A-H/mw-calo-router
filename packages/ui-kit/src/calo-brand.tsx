import { createElement, type HTMLAttributes, type ReactNode, type SVGProps } from "react";
import { cn } from "./lib/utils";
import { CALO_MARK_PATH, CALO_WORDMARK_PATH, CALO_WORDMARK_VIEWBOX } from "./calo-brand-vectors";

export { CALO_MARK_PATH, CALO_WORDMARK_PATH, CALO_WORDMARK_VIEWBOX } from "./calo-brand-vectors";

export interface CaloMarkProps extends SVGProps<SVGSVGElement> {
  label?: string;
}

/**
 * The Calo symbol: a torn ticket with a punch hole and a route line through it.
 * First-party Calo geometry — the master lives in mw-design under
 * packages/assets/brand/source/calo-master.svg.
 */
export function CaloMark({ label, className, ...props }: CaloMarkProps) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      className={cn("ci-calo-mark", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...props}
    >
      {label && <title>{label}</title>}
      <g stroke="currentColor" strokeWidth={9} strokeLinecap="square" strokeLinejoin="miter">
        <path d="M34 26 H214 L226 38 V86 M226 170 V218 L214 230 H34 L22 218 V170 M22 86 V38 Z" />
        <path d="M226 96 V136" />
        <path d="M58 186 L104 140 L140 176 L198 104" />
      </g>
      <circle cx="206" cy="60" r="13" stroke="currentColor" strokeWidth={7} />
      <g stroke="currentColor" strokeWidth={7}>
        <rect x="48" y="176" width="20" height="20" />
        <rect x="94" y="130" width="20" height="20" />
        <rect x="130" y="166" width="20" height="20" />
      </g>
      <path d="M186 96 L206 76 L226 96 L206 116 Z" fill="currentColor" />
    </svg>
  );
}

export interface CaloLogoProps extends HTMLAttributes<HTMLSpanElement> {
  label?: string;
  showMark?: boolean;
}

/** The Calo wordmark with its mark, sized to the surrounding text. */
export function CaloLogo({ label = "Calo", showMark = true, className, ...props }: CaloLogoProps) {
  return (
    <span role="img" aria-label={label} className={cn("ci-calo-logo", className)} {...props}>
      {showMark && <CaloMark />}
      <svg
        viewBox={CALO_WORDMARK_VIEWBOX}
        className="ci-calo-wordmark"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth={10}
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d={CALO_WORDMARK_PATH} />
      </svg>
    </span>
  );
}

export interface CaloLockupProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string | null;
  logoSrc?: string | null;
  showMark?: boolean;
}

/**
 * The full Calo lockup. When an operator sets an instance name or a custom
 * logo, that wins — the same white-label path upstream documented for
 * operators who run their own instance.
 */
export function CaloLockup({ name, logoSrc, showMark = false, className, ...props }: CaloLockupProps) {
  if (name || logoSrc) {
    return (
      <span
        role="img"
        aria-label={name || "Calo"}
        className={cn("inline-flex items-center gap-2", className)}
        {...props}
      >
        {logoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element -- operator-supplied white-label logo (data: or remote URL), not a static/known asset
          <img src={logoSrc} alt="" className="size-6 object-contain" />
        ) : (
          <CaloMark />
        )}
        {name && (
          <span aria-hidden="true" className="truncate font-semibold">
            {name}
          </span>
        )}
      </span>
    );
  }
  return (
    <span role="img" aria-label="Calo" className={cn("ci-calo-lockup", className)} {...props}>
      <CaloMark />
      {showMark && <span className="ci-calo-product" aria-hidden="true">Calo</span>}
    </span>
  );
}

export interface EditorialSectionProps extends HTMLAttributes<HTMLElement> {
  index: string;
  label: string;
  children?: ReactNode;
}

export function EditorialSection({ index, label, children, className, ...props }: EditorialSectionProps) {
  return (
    <section className={cn("ci-editorial-section", className)} {...props}>
      <div className="ci-editorial-label">
        <span>{index}</span>
        <span>{label}</span>
      </div>
      {children}
    </section>
  );
}

export interface EditorialCardProps extends HTMLAttributes<HTMLElement> {
  eyebrow: string;
  title: string;
  description?: string;
  href: string;
  linkLabel?: string;
}

export function EditorialCard({ eyebrow, title, description, href, linkLabel = "Read more", className, ...props }: EditorialCardProps) {
  return (
    <article className={cn("ci-editorial-card", className)} {...props}>
      <span className="ci-editorial-card-eyebrow">{eyebrow}</span>
      <h3>
        <a href={href}>{title}</a>
      </h3>
      {description && <p>{description}</p>}
      <a href={href} className="ci-editorial-card-link" aria-label={`${linkLabel}: ${title}`}>
        {linkLabel}
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
