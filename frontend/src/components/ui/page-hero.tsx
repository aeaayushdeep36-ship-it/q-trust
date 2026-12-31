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
  /** Optional subtle architectural background pattern for dark instrument heroes. */
  surface?: "default" | "dots" | "ledger";
  /** @deprecated Eyebrow chrome removed; kept optional for backwards compatibility. */
  eyebrow?: string;
  /** Optional understated metadata line (e.g., provenance dates or chain info) shown below the subtitle. */
  meta?: ReactNode;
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
  quantum: "border-quantum/30 bg-night-primary-surface text-quantum-soft",
  teal: "border-qtrust-300/30 bg-night-primary-surface text-qtrust-300",
  neutral: "border-night-edge-strong bg-night-raised text-night-ink",
  success: "border-night-success/30 bg-night-success-surface text-night-success",
  warning: "border-night-warning/30 bg-night-warning-surface text-night-warning",
};

const CANVAS_BADGE_CLASSES: Record<PageHeroBadgeTone, string> = {
  quantum: "border-qtrust-300/60 bg-qtrust-50 text-qtrust-800",
  teal: "border-qtrust-300/60 bg-qtrust-50 text-qtrust-800",
  neutral: "border-neutral-border bg-neutral-surface text-muted-foreground",
  success: "border-success-border bg-success-surface text-success",
  warning: "border-warning-border bg-warning-surface text-warning",
};

/**
 * Shared page header primitive for Q-Trust subroutes.
 * Pure Server Component — pairs with `DARK_HERO_ROUTES` (`tone="night" | "canvas"`).
 */
export function PageHero({
  tone,
  surface = "default",
  meta,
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
          ? "border-night-edge bg-night bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-quantum-dim)_12%,var(--color-night))_0%,var(--color-night)_68%)] text-night-ink"
          : "border-border bg-canvas text-foreground shadow-[var(--shadow-hero-canvas)]",
        compact ? "py-6 sm:py-8" : "py-10 sm:py-14 lg:py-16",
        className,
      )}
    >
      {isNight && surface !== "default" && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 opacity-80",
            surface === "dots" ? "qt-dot-grid" : "qt-ledger-rules",
          )}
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
            <h1
              className={cn(
                "font-display font-semibold tracking-[-0.035em]",
                compact
                  ? "text-2xl leading-[1.12] sm:text-3xl"
                  : "text-3xl leading-[1.08] sm:text-5xl",
                isNight ? "text-night-ink" : "text-foreground",
              )}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={cn(
                  "mt-3 max-w-2xl text-base leading-relaxed",
                  !compact && "sm:text-lg",
                  isNight ? "text-night-ink-soft" : "text-muted-foreground",
                )}
              >
                {subtitle}
              </p>
            )}

            {meta && (
              <p
                className={cn(
                  "mt-3 text-xs",
                  isNight ? "text-night-ink-soft/80" : "text-muted-foreground",
                )}
              >
                {meta}
              </p>
            )}

            {badges && badges.length > 0 && (
              <ul className="mt-4 flex flex-wrap items-center gap-2">
                {badges.map((badge) => {
                  const badgeTone = badge.tone ?? (isNight ? "quantum" : "teal");
                  return (
                    <li
                      key={`${badgeTone}-${badge.label}`}
                      className={cn(
                        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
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
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="min-w-0">{aside}</div>}
        </div>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
