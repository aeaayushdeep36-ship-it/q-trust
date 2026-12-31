"use client";

/**
 * Primary site header — rendered by the root layout so every route is
 * navigable.
 *
 * The brand mark doubles as the left-hand sidebar trigger: hovering or
 * focusing the Q-Trust logo morphs it into a sidebar panel icon, and clicking
 * opens the full navigation drawer containing every protocol destination.
 * The top bar stays uncluttered with only the four primary destinations
 * (`Dashboard`, `Vendors`, `Demo`, `Pricing`), network status, and `Launch app`.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { useCallback, useEffect, useRef, useState } from "react";
import { CHAIN } from "@/lib/config";
import { API_DOCS_URL } from "@/lib/api";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from "@/app/icons";
import { CommandPaletteTrigger } from "@/components/command-palette";
import { QTrustLogoMark, QTrustWordmark } from "@/components/ui/brand-mark";

function SidebarPanelIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
      <path d="m13.5 9.5 2.5 2.5-2.5 2.5" />
    </svg>
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  );
}

interface NavItem {
  label: string;
  href: string;
  match: string | null;
}

/**
 * `match` drives the active indicator. Section links (`/#…`) never mark
 * themselves current — the home page owns its own scroll position and a route
 * link already represents "where am I".
 */
const topNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", match: "/dashboard" },
  { label: "Vendors", href: "/vendors", match: "/vendors" },
  { label: "Demo", href: "/demo", match: "/demo" },
  { label: "Pricing", href: "/pricing", match: "/pricing" },
];

const sidebarGroups: Array<{ heading: string; items: NavItem[] }> = [
  {
    heading: "Core Platform",
    items: [
      { label: "Protocol", href: "/#workflow", match: null },
      { label: "Dashboard", href: "/dashboard", match: "/dashboard" },
      { label: "Enterprise", href: "/enterprise", match: "/enterprise" },
      { label: "Vendors", href: "/vendors", match: "/vendors" },
      { label: "Scanner", href: "/scanner", match: "/scanner" },
    ],
  },
  {
    heading: "Verification & Labs",
    items: [
      { label: "Verify", href: "/v", match: "/v" },
      { label: "Passport", href: "/passport", match: "/passport" },
      { label: "PQC Lab", href: "/pqc-lab", match: "/pqc-lab" },
      { label: "Ledger", href: "/ledger", match: "/ledger" },
      { label: "Certify", href: "/certify", match: "/certify" },
    ],
  },
  {
    heading: "Resources",
    items: [
      { label: "Evidence", href: "/evidence", match: "/evidence" },
      { label: "Research", href: "/research", match: "/research" },
      { label: "Demo", href: "/demo", match: "/demo" },
      { label: "Pricing", href: "/pricing", match: "/pricing" },
    ],
  },
];

function isActive(pathname: string, match: string | null): boolean {
  if (!match) return false;
  return pathname === match || pathname.startsWith(`${match}/`);
}

const docsHref = `${API_DOCS_URL.replace(/\/$/, "")}/docs`;

/** Routes with a full-bleed dark hero directly beneath the sticky header. */
const DARK_HERO_EXACT_ROUTES = new Set([
  "/",
  "/scanner",
  "/v",
  "/certify",
  "/passport",
  "/pqc-lab",
  "/ledger",
  "/pricing",
  "/research",
  "/why-now",
  "/compare",
  "/evidence",
  "/developers",
  "/demo",
  "/enterprise",
]);

const DARK_HERO_PREFIX_ROUTES = ["/v/"];

export function isDarkHeroRoute(pathname: string): boolean {
  return (
    DARK_HERO_EXACT_ROUTES.has(pathname) ||
    DARK_HERO_PREFIX_ROUTES.some((prefix) => pathname.startsWith(prefix))
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() ?? "";
  const hasDarkHero = isDarkHeroRoute(pathname);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const sync = () => setScrolled(hasDarkHero && window.scrollY > 24);
    const rafId = window.requestAnimationFrame(sync);
    if (!hasDarkHero) {
      return () => window.cancelAnimationFrame(rafId);
    }
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", sync);
    };
  }, [hasDarkHero]);

  const measureIndicator = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const activeItem = topNavItems.find((item) => isActive(pathname, item.match));
    if (!activeItem) {
      setIndicator(null);
      return;
    }
    const el = linkRefs.current[activeItem.label];
    if (!el) {
      setIndicator(null);
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    if (elRect.width <= 0) {
      setIndicator(null);
      return;
    }
    setIndicator({ x: elRect.left - navRect.left, w: elRect.width });
  }, [pathname]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(measureIndicator);
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === "undefined") {
      return () => window.cancelAnimationFrame(rafId);
    }
    const observer = new ResizeObserver(() => measureIndicator());
    observer.observe(nav);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [measureIndicator]);

  const isBleedingTop = hasDarkHero && !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-[var(--dur-panel)] ease-brand motion-reduce:transition-none ${
        isBleedingTop
          ? "border-transparent bg-night"
          : "border-night-edge bg-night-raised shadow-[var(--shadow-header-night)]"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left cluster: Logo (hover -> side panel trigger) + Website name + Search */}
        <div className="flex shrink-0 items-center gap-3">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                title="Open navigation sidebar"
                className="group relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-night-raised text-quantum-soft transition-colors duration-200 motion-reduce:transition-none hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                <QTrustLogoMark className="h-6 w-6 transition-all duration-200 motion-reduce:transition-none group-hover:scale-75 group-hover:opacity-0 group-focus-visible:scale-75 group-focus-visible:opacity-0" />
                <SidebarPanelIcon className="absolute h-[18px] w-[18px] scale-75 opacity-0 transition-all duration-200 motion-reduce:transition-none group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="qt-overlay fixed inset-0 z-50 bg-night/75" />
              <Dialog.Content
                aria-label="Navigation sidebar"
                className="qt-drawer fixed inset-y-0 left-0 z-50 flex h-full w-[86%] max-w-[19.5rem] flex-col border-r border-night-edge bg-night-raised p-5 shadow-[var(--shadow-popover-night)] focus:outline-none"
              >
                <div className="flex items-center justify-between border-b border-night-edge pb-4">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                  >
                    <QTrustLogoMark className="h-6 w-6 shrink-0" />
                    <QTrustWordmark size="sm" />
                  </Link>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-night-ink-soft transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                    >
                      <CloseIcon className="h-4 w-4" />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Title className="sr-only">Navigation menu</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Full site navigation sidebar
                </Dialog.Description>

                <nav
                  aria-label="Sidebar"
                  className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto pr-1"
                >
                  {sidebarGroups.map((group, groupIdx) => (
                    <div
                      key={group.heading}
                      className={`flex flex-col gap-0.5 ${groupIdx > 0 ? "border-t border-white/[0.08] pt-3.5" : ""}`}
                    >
                      <div className="px-3.5 pb-1 text-xs font-medium text-night-ink-soft">
                        {group.heading}
                      </div>
                      {group.items.map((item) => {
                        const active = isActive(pathname, item.match);
                        return (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center justify-between rounded-lg px-3.5 py-2 text-sm font-medium transition motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
                              active
                                ? "border border-quantum/30 bg-quantum/10 text-white"
                                : "border border-transparent text-night-ink-soft hover:bg-white/[0.06] hover:text-white"
                            }`}
                          >
                            <span>{item.label}</span>
                            {active && (
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-quantum"
                                aria-hidden="true"
                              />
                            )}
                          </Link>
                        );
                      })}
                      {group.heading === "Resources" && (
                        <a
                          href={docsHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between rounded-lg border border-transparent px-3.5 py-2 text-sm font-medium text-night-ink-soft transition motion-reduce:transition-none hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                        >
                          <span>API docs</span>
                          <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="mb-3 flex items-center gap-2 text-xs text-night-ink-soft">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-qtrust-400"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{CHAIN.name} · live</span>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-quantum-soft px-4 py-2.5 text-xs font-semibold text-night transition hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                  >
                    Launch app
                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
          >
            <QTrustWordmark size="md" />
          </Link>

          <CommandPaletteTrigger />
        </div>

        {/* Center primary navigation (4 links) */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden shrink-0 items-center gap-1 rounded-lg border border-night-edge bg-night-raised p-1 md:flex"
        >
          {indicator && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-0 top-1 z-0 rounded-md bg-night-elevated ring-1 ring-inset ring-night-edge-strong transition-[transform,width] duration-[var(--dur-glide)] ease-glide motion-reduce:transition-none"
              style={{
                width: indicator.w,
                transform: `translate3d(${indicator.x}px, 0, 0)`,
              }}
            >
              <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-quantum/80" />
            </span>
          )}
          {topNavItems.map((item) => {
            const active = isActive(pathname, item.match);
            return (
              <Link
                key={item.label}
                ref={(el) => {
                  linkRefs.current[item.label] = el;
                }}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative z-10 shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-[var(--dur-micro)] ease-brand motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
                  active
                    ? indicator
                      ? "text-night-ink"
                      : "bg-night-elevated text-night-ink"
                    : "text-night-ink-soft hover:bg-night-elevated/50 hover:text-night-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right cluster: Network indicator + Launch app CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-white/10 bg-night-raised px-2.5 py-1 text-xs font-medium text-night-ink-soft lg:inline-flex">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-qtrust-400"
              aria-hidden="true"
            />
            {CHAIN.name}
          </span>
          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-xs font-semibold text-night transition hover:bg-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            Launch app
            <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </header>
  );
}
