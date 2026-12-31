import { useId } from "react";
import type { SVGProps } from "react";

/**
 * Hexagonal Q-Trust brand mark shared across header, sidebar, and footer.
 * Uses `useId()` so multiple instances on the same page never share gradient IDs.
 */
export function QTrustLogoMark(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const strokeId = `${id}-stroke`;
  const fillId = `${id}-fill`;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient id={strokeId} x1="4" y1="3" x2="28" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="55%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id={fillId} x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#0a635c" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.75 27 8.9v12.2L16 27.25 5 21.1V8.9L16 2.75Z"
        fill={`url(#${fillId})`}
        stroke={`url(#${strokeId})`}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="14.75" r="5.25" stroke="#e2f8fb" strokeWidth="2" />
      <path d="M19.2 18.45 23 22.25" stroke="#67e8f9" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="15.5" cy="14.75" r="1.5" fill="#67e8f9" />
    </svg>
  );
}

const WORDMARK_SIZE = {
  sm: "text-[15px]",
  md: "text-[17px]",
  lg: "text-[20px]",
} as const;

/**
 * Distinct Q-Trust geometric wordmark rendered in Oxanium (`--font-brand`),
 * deliberately separate from the Inter Tight page-heading typography.
 * Preserves literal `"Q-Trust"` DOM text for accessibility, copy-paste, and tests.
 */
export function QTrustWordmark({
  size = "md",
  tone = "night",
  className = "",
}: {
  size?: keyof typeof WORDMARK_SIZE;
  tone?: "night" | "light";
  className?: string;
}) {
  const ink = tone === "night" ? "text-white" : "text-foreground";
  const dash = tone === "night" ? "text-quantum-soft" : "text-qtrust-600";

  return (
    <span
      className={`inline-flex items-baseline whitespace-nowrap font-brand font-bold leading-none tracking-[0.04em] ${WORDMARK_SIZE[size]} ${ink} ${className}`}
    >
      <span>Q</span>
      <span className={`mx-[0.04em] ${dash}`}>-</span>
      <span>Trust</span>
    </span>
  );
}
