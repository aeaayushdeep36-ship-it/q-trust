import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Scrollable code / command block (pure Server Component).
 *
 * `role="region"` plus `tabIndex={0}` and `aria-label` satisfies keyboard
 * accessibility (`scrollable-region-focusable`). `CodeBlockFrame` adds a
 * machined terminal bezel header without pulling client JS into static pages.
 */
export interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  /** Accessible name for the scroll region, e.g. "Independent verification commands". */
  label: string;
  children: React.ReactNode;
}

export function CodeBlock({ label, className, children, ...props }: CodeBlockProps) {
  return (
    <pre
      tabIndex={0}
      role="region"
      aria-label={label}
      className={cn(
        "scrollbar-thin focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum focus-visible:ring-offset-2 focus-visible:ring-offset-night",
        className,
      )}
      {...props}
    >
      {children}
    </pre>
  );
}

export interface CodeBlockFrameProps {
  title?: string;
  language?: string;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function CodeBlockFrame({
  title,
  language,
  headerActions,
  children,
  className,
}: CodeBlockFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-night-edge bg-night text-night-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum/45 to-transparent"
      />
      <div className="flex items-center justify-between gap-3 border-b border-night-edge bg-night-raised px-4 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-quantum/45" />
          </span>
          {title ? (
            <span className="truncate font-mono text-xs text-night-ink-soft">
              {title}
            </span>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {language ? (
            <span className="rounded border border-white/10 bg-night px-1.5 py-0.5 font-mono text-label uppercase tracking-[0.12em] text-night-ink-soft">
              {language}
            </span>
          ) : null}
          {headerActions}
        </div>
      </div>
      {children}
    </div>
  );
}
