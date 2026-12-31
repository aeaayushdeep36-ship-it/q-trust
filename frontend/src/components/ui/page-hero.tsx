import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PageHeroBadgeTone =
  | "quantum"
  | "teal"
  | "neutral"
  | "success"
  | "warning";

export interface PageHeroBadge {
  label: string;
  tone?: PageHeroBadgeTone;
}

export interface PageHeroProps {
  tone: "night" | "canvas";
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  badges?: PageHeroBadge[];
  actions?: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
  className?: string;
  children?: ReactNode;
}

const NIGHT_BADGE_CLASSES: Record<PageHeroBadgeTone, string> = {
  quantum: "border-quantum/35 bg-night-primary-surface text-quantum-soft",
  teal: "border-qtrust-300/35 bg-night-primary-surface text-qtrust-300",
  neutral: "border-white/15 bg-night-raised text-night-ink",
  success: "border-night-success/35 bg-night-success-surface text-night-success",
  warning: "border-night-warning/35 bg-night-warning-surface text-night-warning",
};

const CANVAS_BADGE_CLASSES: Record<PageHeroBadgeTone, string> = {
  quantum: "border-qtrust-300/60 bg-qtrust-50 text-qtrust-800",
  teal: "border-qtrust-300/60 bg-qtrust-50 text-qtrust-800",
  neutral: "border-neutral-border bg-neutral-surface text-muted-foreground",
  success: "border-success-border bg-success-surface text-success",
  warning: "border-warning-border bg-warning-surface text-warning",
};

/**
 * Shared architectural hero primitive unifying all 17 Q-Trust subroutes.
 * Pure Server Component — pairs with `DARK_HERO_ROUTES` (`tone="night" | "canvas"`).
 */
export function PageHero({
  tone,
  eyebrow,
  title,
  subtitle,
  badges,
  actions,
  aside,
  compact = false,
  className,
  children,
}: PageHeroProps) {
  const isNight = tone === "night";
  const badgePalette = isNight ? NIGHT_BADGE_CLASSES : CANVAS_BADGE_CLASSES;

  return (
    <section
      className={cn(
        "relative overflow-x-clip border-b",
        isNight
          ? "border-white/10 bg-night text-night-ink"
          : "border-border bg-canvas text-foreground",
        compact ? "py-10 sm:py-12" : "py-14 sm:py-16 lg:py-20",
        className,
      )}
    >
      {isNight ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 52% 68% at 86% 12%, color-mix(in srgb, var(--color-quantum-dim) 28%, transparent) 0%, transparent 72%)",
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in srgb, var(--color-border) 80%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-border) 80%, transparent) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)",
          }}
        />
      )}

      <div className="relative mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div
          className={cn(
            aside
              ? "grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:gap-12"
              : "max-w-4xl",
          )}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "eyebrow-rule",
                  isNight ? "bg-quantum-soft" : "bg-qtrust-800",
                )}
              />
              <span
                className={cn(
                  "font-mono text-label font-semibold uppercase tracking-[0.18em]",
                  isNight ? "text-quantum-soft" : "text-qtrust-800",
                )}
              >
                {eyebrow}
              </span>
            </div>

            <h1
              className={cn(
                "mt-4 font-display font-semibold tracking-tight",
                compact
                  ? "text-3xl leading-[1.08] sm:text-4xl"
                  : "text-3xl leading-[1.05] sm:text-5xl",
                isNight ? "text-night-ink" : "text-foreground",
              )}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={cn(
                  "mt-4 max-w-2xl text-base leading-relaxed sm:text-lg",
                  isNight ? "text-night-ink-soft" : "text-muted-foreground",
                )}
              >
                {subtitle}
              </p>
            )}

            {badges && badges.length > 0 && (
              <ul className="mt-5 flex flex-wrap items-center gap-2">
                {badges.map((badge) => {
                  const badgeTone = badge.tone ?? (isNight ? "quantum" : "teal");
                  return (
                    <li
                      key={`${badgeTone}-${badge.label}`}
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-micro font-medium tracking-[0.04em]",
                        badgePalette[badgeTone],
                      )}
                    >
                      {badge.label}
                    </li>
                  );
                })}
              </ul>
            )}

            {actions && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="min-w-0">{aside}</div>}
        </div>

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
