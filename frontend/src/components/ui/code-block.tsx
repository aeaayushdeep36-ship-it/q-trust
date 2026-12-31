import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Scrollable code / command block (pure Server Component).
 *
 * `role="region"` plus `tabIndex={0}` and `aria-label` satisfies keyboard
 * accessibility (`scrollable-region-focusable`).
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
