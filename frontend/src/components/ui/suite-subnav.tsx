import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SuiteRoute {
  href: string;
  label: string;
}

export const SUITE_ROUTES: readonly SuiteRoute[] = [
  { href: "/scanner", label: "Scanner" },
  { href: "/v", label: "Verify" },
  { href: "/passport", label: "Passport" },
  { href: "/pqc-lab", label: "PQC Lab" },
  { href: "/ledger", label: "Ledger" },
  { href: "/certify", label: "Certify" },
  { href: "/research", label: "Research" },
  { href: "/pricing", label: "Pricing" },
] as const;

export interface SuiteSubnavProps {
  current: string;
  className?: string;
}

/**
 * Compact (<= 44px) contextual navigation strip placed inside the page body
 * directly below the dark hero band. Gives visitors 1-click lateral wayfinding
 * across Q-Trust's 8 core verification, lab, and research routes without
 * altering the 4-link primary header contract.
 */
export function SuiteSubnav({ current, className }: SuiteSubnavProps) {
  return (
    <div
      className={cn(
        "qt-no-print seam-night-to-canvas border-b border-border bg-canvas-raised",
        className,
      )}
    >
      <div className="mx-auto flex h-11 max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <nav
          aria-label="Protocol suite"
          className="scrollbar-thin flex min-w-0 items-center gap-1 overflow-x-auto py-1"
        >
          {SUITE_ROUTES.map((route) => {
            const active =
              current === route.href ||
              (route.href === "/v" && current.startsWith("/v/"));
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600",
                  active
                    ? "bg-night text-night-ink"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>
        <span className="hidden shrink-0 font-mono text-label text-muted-foreground lg:inline">
          ⌘K to jump
        </span>
      </div>
    </div>
  );
}
