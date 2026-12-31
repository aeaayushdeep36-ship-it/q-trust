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
import { useEffect, useState } from "react";
import { CHAIN } from "@/lib/config";
import { API_DOCS_URL } from "@/lib/api";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from "@/app/icons";
import { CommandPaletteTrigger } from "@/components/command-palette";
import { QTrustLogoMark } from "@/components/ui/brand-mark";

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
const DARK_HERO_ROUTES = new Set([
  "/",
  "/pricing",
  "/research",
  "/why-now",
  "/compare",
  "/evidence",
  "/developers",
  "/demo",
]);

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const hasDarkHero = DARK_HERO_ROUTES.has(pathname ?? "");

  useEffect(() => {
    if (!hasDarkHero) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasDarkHero]);

  const isBleedingTop = hasDarkHero && !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-300 ease-brand motion-reduce:transition-none ${
        isBleedingTop
          ? "border-transparent bg-night/25 backdrop-blur-md"
          : "border-white/10 bg-night/90 backdrop-blur-xl"
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-quantum/50 to-transparent transition-opacity duration-300 motion-reduce:transition-none ${
          isBleedingTop ? "opacity-0" : "opacity-100"
        }`}
      />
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
                className="group relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-quantum/30 bg-quantum/[0.08] text-quantum-soft shadow-[0_0_16px_rgba(34,211,238,0.12)] transition-all duration-200 motion-reduce:transition-none hover:border-quantum/60 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                <QTrustLogoMark className="h-6 w-6 transition-all duration-200 motion-reduce:transition-none group-hover:scale-75 group-hover:opacity-0 group-focus-visible:scale-75 group-focus-visible:opacity-0" />
                <SidebarPanelIcon className="absolute h-[18px] w-[18px] scale-75 opacity-0 transition-all duration-200 motion-reduce:transition-none group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" />
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-night/70 backdrop-blur-sm transition-opacity" />
              <Dialog.Content
                aria-label="Navigation sidebar"
                className="fixed inset-y-0 left-0 z-50 flex h-full w-[86%] max-w-[19.5rem] flex-col border-r border-white/10 bg-night/95 p-5 shadow-2xl backdrop-blur-2xl focus:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-quantum/65 via-quantum-soft/25 to-transparent"
                />
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-quantum/30 bg-quantum/10">
                      <QTrustLogoMark className="h-5 w-5" />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold leading-none tracking-tight text-white">
                        Q-Trust
                      </span>
                      <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-night-ink-soft">
                        PQC assurance
                      </span>
                    </div>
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
                      <div className="px-3.5 pb-1 font-mono text-label font-semibold uppercase tracking-[0.18em] text-night-ink-soft">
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
                            className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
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
                          className="flex items-center justify-between rounded-xl border border-transparent px-3.5 py-2 text-sm font-medium text-night-ink-soft transition motion-reduce:transition-none hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                        >
                          <span>API docs</span>
                          <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  ))}
                </nav>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-night-ink-soft">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-qtrust-400 shadow-[0_0_8px_rgba(45,212,191,0.65)]"
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{CHAIN.name} · live</span>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-quantum-soft px-4 py-2.5 text-xs font-semibold text-night transition hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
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
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
          >
            <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-white">
              Q-Trust
            </span>
            <span
              className="hidden h-4 w-px bg-white/15 sm:inline-block"
              aria-hidden="true"
            />
            <span className="hidden whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-night-ink-soft sm:inline">
              PQC assurance
            </span>
          </Link>

          <CommandPaletteTrigger />
        </div>

        {/* Center primary navigation: machined floating glass instrument pill (4 links) */}
        <nav
          aria-label="Primary"
          className="hidden shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md md:flex"
        >
          {topNavItems.map((item) => {
            const active = isActive(pathname ?? "", item.match);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
                  active
                    ? "bg-white/[0.12] text-white shadow-[inset_0_1px_0_rgba(103,232,249,0.28)]"
                    : "text-night-ink-soft hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-3 bottom-[2px] h-[1.5px] rounded-full bg-quantum-soft transition-transform duration-200 motion-reduce:transition-none ${
                    active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right cluster: Base Sepolia status pill + Launch app CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-night-ink-soft lg:inline-flex">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-qtrust-400 shadow-[0_0_8px_rgba(45,212,191,0.65)]"
              aria-hidden="true"
            />
            {CHAIN.name}
          </span>
          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs font-semibold text-night shadow-sm transition hover:bg-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            Launch app
            <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </header>
  );
}
