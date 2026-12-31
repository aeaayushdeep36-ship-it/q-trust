/**
 * Bento grid primitives — server components, pure layout.
 *
 * `BentoGrid` is the responsive cell container (1 col mobile, 2 md, 3 lg;
 * callers can override via `className`, e.g. `lg:grid-cols-12`).
 * `BentoCard` supports `light` (alabaster) and `dark` (night) surfaces with
 * optional `elevation` ("flat" | "raised" | "featured") and `metric` slots.
 */
import type { ComponentType, HTMLAttributes, ReactNode, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function BentoGrid({ children, className = "", ...props }: BentoGridProps) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export interface BentoCardProps {
  /** Mono eyebrow line above the title (number or label register). */
  eyebrow?: string;
  /** Decorative icon; always rendered aria-hidden (paired with visible text). */
  icon?: IconComponent;
  /** Optional right-aligned tabular telemetry metric in the card header. */
  metric?: ReactNode;
  title: ReactNode;
  /** Heading level for the title — "h3" by default, "h2" when the card carries its section's heading. */
  titleAs?: "h2" | "h3";
  /** Extra classes on the title element (e.g. editorial scale on a lead card). */
  titleClassName?: string;
  body?: ReactNode;
  /** Trailing slot — footers, links, or structured sub-blocks. */
  children?: ReactNode;
  /** Surface variant: light uses alabaster card tokens; dark uses night tokens. */
  surface?: "light" | "dark";
  /** Architectural elevation tier. */
  elevation?: "flat" | "raised" | "featured";
  className?: string;
}

export function BentoCard({
  eyebrow,
  icon: Icon,
  metric,
  title,
  titleAs: Title = "h3",
  titleClassName = "",
  body,
  children,
  surface = "dark",
  elevation = "raised",
  className = "",
}: BentoCardProps) {
  const isLight = surface === "light";
  const isFeatured = elevation === "featured";

  const surfaceClasses = isLight
    ? elevation === "flat"
      ? "border-border bg-canvas text-foreground"
      : isFeatured
        ? "border-qtrust-300/70 bg-canvas-raised text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(10,99,92,0.16)] hover:border-qtrust-600/45"
        : "border-border bg-canvas-raised text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-qtrust-600/35 hover:shadow-[0_12px_32px_rgba(15,23,42,0.07)]"
    : elevation === "flat"
      ? "border-night-edge bg-night text-night-ink"
      : isFeatured
        ? "border-quantum/35 bg-night-raised text-night-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_40px_-20px_rgba(14,116,144,0.35)]"
        : "border-night-edge bg-night-raised text-night-ink";

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-[border-color,box-shadow] duration-200 ease-brand motion-reduce:transition-none ${surfaceClasses} ${className}`.trim()}
    >
      {isFeatured && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
              isLight ? "via-qtrust-500/50" : "via-quantum-soft/60"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-3 left-3 h-2.5 w-2.5 border-t border-l ${
              isLight ? "border-qtrust-600/35" : "border-quantum-soft/40"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-3 right-3 h-2.5 w-2.5 border-t border-r ${
              isLight ? "border-qtrust-600/35" : "border-quantum-soft/40"
            }`}
          />
        </>
      )}

      {(eyebrow || Icon || metric) && (
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {Icon && (
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                  isLight
                    ? "border-qtrust-300/45 bg-qtrust-50 text-qtrust-600"
                    : "border-night-edge bg-night text-quantum-soft"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
            {eyebrow ? (
              <span
                className={`font-mono text-label font-semibold uppercase tracking-[0.2em] ${
                  isLight ? "text-qtrust-800" : "text-quantum-soft"
                }`}
              >
                {eyebrow}
              </span>
            ) : null}
          </div>
          {metric ? (
            <div
              className={`shrink-0 text-right font-mono tabular-nums ${
                isLight ? "text-foreground" : "text-night-ink"
              }`}
            >
              {metric}
            </div>
          ) : null}
        </div>
      )}

      <Title className={`mt-5 text-2xl font-semibold tracking-[-0.04em] ${titleClassName}`.trim()}>
        {title}
      </Title>
      {body && (
        <p className={`mt-3 text-sm leading-6 ${isLight ? "text-muted-foreground" : "text-night-ink-soft"}`}>
          {body}
        </p>
      )}
      {children && <div className="mt-auto pt-5">{children}</div>}
    </article>
  );
}
