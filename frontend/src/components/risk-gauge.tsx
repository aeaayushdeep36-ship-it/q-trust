"use client";

import { CountUp } from "@/components/ui/count-up.client";
import { cn } from "@/lib/utils";

export type RiskGaugeLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "NONE";
export type RiskGaugeSize = "sm" | "md" | "lg";
export type RiskGaugeSurface = "light" | "dark";

export interface RiskGaugeProps {
  score: number;
  level: RiskGaugeLevel;
  label?: string;
  size?: RiskGaugeSize;
  surface?: RiskGaugeSurface;
  animate?: boolean;
  className?: string;
}

const SIZE_CONFIG: Record<
  RiskGaugeSize,
  { px: number; stroke: number; scoreClass: string; showBands: boolean }
> = {
  sm: { px: 84, stroke: 6.5, scoreClass: "text-xl font-semibold", showBands: false },
  md: { px: 144, stroke: 8.5, scoreClass: "text-3xl font-semibold", showBands: true },
  lg: { px: 172, stroke: 9.5, scoreClass: "text-4xl font-semibold", showBands: true },
};

const LEVEL_STROKE: Record<RiskGaugeLevel, string> = {
  CRITICAL: "var(--color-risk-critical)",
  HIGH: "var(--color-risk-high)",
  MEDIUM: "var(--color-risk-medium)",
  LOW: "var(--color-risk-low)",
  NONE: "var(--color-risk-none)",
};

const LEVEL_TEXT_LIGHT: Record<RiskGaugeLevel, string> = {
  CRITICAL: "text-risk-critical",
  HIGH: "text-risk-high",
  MEDIUM: "text-risk-medium",
  LOW: "text-risk-low",
  NONE: "text-risk-none",
};

const LEVEL_TEXT_DARK: Record<RiskGaugeLevel, string> = {
  CRITICAL: "text-night-danger",
  HIGH: "text-night-warning",
  MEDIUM: "text-night-warning",
  LOW: "text-night-success",
  NONE: "text-night-ink-soft",
};

const LEVEL_SURFACE_LIGHT: Record<RiskGaugeLevel, string> = {
  CRITICAL: "bg-risk-critical/10",
  HIGH: "bg-risk-high/10",
  MEDIUM: "bg-risk-medium/10",
  LOW: "bg-risk-low/10",
  NONE: "bg-risk-none/10",
};

const BANDS: ReadonlyArray<{ key: RiskGaugeLevel; short: string; colorClass: string }> = [
  { key: "NONE", short: "NONE", colorClass: "bg-risk-none" },
  { key: "LOW", short: "LOW", colorClass: "bg-risk-low" },
  { key: "MEDIUM", short: "MED", colorClass: "bg-risk-medium" },
  { key: "HIGH", short: "HIGH", colorClass: "bg-risk-high" },
  { key: "CRITICAL", short: "CRIT", colorClass: "bg-risk-critical" },
];

const TICKS = Array.from({ length: 12 }, (_, idx) => {
  const angle = ((idx * 30 - 90) * Math.PI) / 180;
  const isMajor = idx % 3 === 0;
  const rOuter = 57;
  const rInner = isMajor ? 52.5 : 54.5;
  return {
    idx,
    isMajor,
    x1: Number((60 + Math.cos(angle) * rInner).toFixed(2)),
    y1: Number((60 + Math.sin(angle) * rInner).toFixed(2)),
    x2: Number((60 + Math.cos(angle) * rOuter).toFixed(2)),
    y2: Number((60 + Math.sin(angle) * rOuter).toFixed(2)),
  };
});

export default function RiskGauge({
  score,
  level,
  label,
  size = "md",
  surface = "light",
  animate = true,
  className,
}: RiskGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, Number.isFinite(score) ? score : 0));
  const cfg = SIZE_CONFIG[size];
  const isDark = surface === "dark";
  // Hard Operational Motion Ban: compact sm KPI tiles render statically.
  const effectiveAnimate = size === "sm" ? false : animate;

  const textClass = isDark
    ? (LEVEL_TEXT_DARK[level] ?? LEVEL_TEXT_DARK.NONE)
    : (LEVEL_TEXT_LIGHT[level] ?? LEVEL_TEXT_LIGHT.NONE);

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full p-2",
          isDark
            ? "border border-night-edge bg-night-raised"
            : (LEVEL_SURFACE_LIGHT[level] ?? LEVEL_SURFACE_LIGHT.NONE),
        )}
      >
        <svg
          width={cfg.px}
          height={cfg.px}
          viewBox="0 0 120 120"
          role="img"
          aria-label={`Risk score ${score} of 100 — ${level}`}
        >
          {/* Precision 12-tick outer degree ring (decorative, non-text) */}
          <g
            aria-hidden="true"
            className={isDark ? "text-night-ink-soft" : "text-night-ink-faint"}
          >
            {TICKS.map((tick) => (
              <line
                key={tick.idx}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke="currentColor"
                strokeWidth={tick.isMajor ? 1.5 : 1}
                strokeLinecap="round"
                opacity={tick.isMajor ? 0.9 : 0.45}
              />
            ))}
          </g>

          {/* Track circle */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth={cfg.stroke}
            className={isDark ? "text-night-edge" : "text-neutral-border"}
          />

          {/* Progress arc — pathLength=100 locked with CountUp duration=0.72 */}
          <circle
            cx="60"
            cy="60"
            r="46"
            fill="none"
            stroke={LEVEL_STROKE[level] ?? LEVEL_STROKE.NONE}
            strokeWidth={cfg.stroke}
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 - clampedScore}
            strokeLinecap="round"
            className={
              effectiveAnimate
                ? "transition-[stroke-dashoffset] duration-[var(--dur-gauge,720ms)] ease-instrument motion-reduce:transition-none"
                : "transition-none"
            }
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <CountUp
            to={clampedScore}
            duration={0.72}
            mode={effectiveAnimate ? "roll" : "instant"}
            className={cn("font-display tabular-nums leading-none", cfg.scoreClass, textClass)}
          />
        </div>
      </div>

      {cfg.showBands ? (
        <div aria-hidden="true" className="grid w-full max-w-[11rem] grid-cols-5 gap-1">
          {BANDS.map((band) => {
            const active = band.key === level;
            return (
              <div key={band.key} className="flex flex-col items-center gap-0.5">
                <span
                  className={cn(
                    "h-1 w-full rounded-full transition-opacity duration-[var(--dur-badge,500ms)] motion-reduce:transition-none",
                    active
                      ? band.colorClass
                      : isDark
                        ? "bg-night-edge"
                        : "bg-neutral-border",
                  )}
                />
                <span
                  className={cn(
                    "font-mono text-[9px] leading-none tracking-[0.06em]",
                    active
                      ? cn("font-semibold", textClass)
                      : isDark
                        ? "text-night-ink-soft/75"
                        : "text-muted-foreground/80",
                  )}
                >
                  {band.short}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}

      {label ? (
        <span className={cn("text-micro", isDark ? "text-night-ink-soft" : "text-muted-foreground")}>
          {label}
        </span>
      ) : null}

      <span
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-1 font-mono text-label font-semibold uppercase tracking-[0.16em] ring-1 ring-inset ring-current",
          textClass,
        )}
      >
        {level}
      </span>
    </div>
  );
}
