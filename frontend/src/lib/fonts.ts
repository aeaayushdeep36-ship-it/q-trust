/**
 * Typography — self-hosted through `next/font`.
 *
 * Three roles, one source of truth (consumed by the `@theme` block in
 * `globals.css`):
 *
 *   --font-display   Inter Tight         clean, spaced display headings
 *   --font-sans      Inter               crisp UI and body copy
 *   --font-brand     Oxanium             distinct geometric wordmark for Q-Trust
 *   --font-mono      JetBrains Mono      hashes, IDs, technical metadata
 *
 * `next/font` downloads these at build time and serves them from `/_next`,
 * so no request leaves the origin on the critical path: the CSP
 * (`font-src 'self'`) stays tight and a third-party font host can never
 * become a single point of failure for first paint.
 */
import { Inter, Inter_Tight, JetBrains_Mono, Oxanium } from "next/font/google";

export const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const fontDisplay = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const fontBrand = Oxanium({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-oxanium",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains-mono",
});

/** All four CSS-variable classes, applied once on `<html>`. */
export const fontVariables = [
  fontSans.variable,
  fontDisplay.variable,
  fontBrand.variable,
  fontMono.variable,
].join(" ");
