// 📖 Docs: obsidian/frontend/components/common.md → "Cta and section styles"

import type { ReactNode } from "react";

/**
 * The site's one button family. Every call to action is one of these, so the
 * size, weight, shape and hover are the same everywhere:
 *
 * - `primary`   — purple pill: the action the section is for (book, find).
 * - `secondary` — paper pill with a hairline: going further (see all, read more).
 * - `glass`     — frosted pill, for a photo or a wash behind it.
 * - `inverse`   — paper pill on a purple ground.
 * - `link`      — purple text with an arrow, inside cards and lists.
 *
 * Hover is a token-timed colour change (and a 2 px arrow nudge), not a spring.
 */
export type CtaVariant = "primary" | "secondary" | "glass" | "inverse" | "link";

const EASE = "duration-[var(--duration-fast)] ease-entrance";
const PILL = `focus-ring group inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-sans text-body-s font-semibold whitespace-nowrap no-underline transition-colors ${EASE}`;

const VARIANT: Record<CtaVariant, string> = {
  primary: `${PILL} border-transparent bg-tomato text-inverse hover:bg-foreground`,
  secondary: `${PILL} border-line bg-background text-foreground hover:border-foreground`,
  glass: `${PILL} border-background/70 bg-background/60 text-foreground backdrop-blur-[16px] hover:bg-background`,
  inverse: `${PILL} border-transparent bg-background text-tomato hover:bg-pink hover:text-foreground`,
  link: `focus-ring group inline-flex items-center gap-1.5 rounded-sm font-sans text-body-s font-semibold whitespace-nowrap text-tomato no-underline`,
};

/** The class string for a variant, for the rare element that is not a plain link. */
export const ctaClass = (variant: CtaVariant = "primary") => VARIANT[variant];

export const CtaArrow = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    focusable="false"
    className={`size-4 shrink-0 transition-transform ${EASE} group-hover:translate-x-0.5`}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

interface CtaProps {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  /** Opens in a new tab. */
  external?: boolean;
  /** A trailing arrow. Default: on for `link` and `secondary`. */
  arrow?: boolean;
  /** Screen-reader name when the visible label is not enough on its own. */
  label?: string;
  className?: string;
}

export const Cta = ({ href, children, variant = "primary", external = false, arrow, label, className = "" }: CtaProps) => {
  const withArrow = arrow ?? (variant === "link" || variant === "secondary");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${VARIANT[variant]} ${className}`}
    >
      {children}
      {withArrow && <CtaArrow />}
    </a>
  );
};
