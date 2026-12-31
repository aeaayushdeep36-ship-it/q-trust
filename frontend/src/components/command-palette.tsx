"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

/**
 * Global command palette (⌘K / Ctrl+K) — keyboard-first navigation layer
 * of the product with instant keyword matching, group filter chips,
 * highlighted matches, and custom dark-theme subtle scrolling.
 */

interface CommandItem {
  label: string;
  hint: string;
  href: string;
  group: "Navigate" | "Work" | "Learn";
  keywords?: string[];
}

const COMMANDS: CommandItem[] = [
  {
    group: "Work",
    label: "Scan an estate",
    hint: "CBOM inventory from source, manifests, TLS",
    href: "/scanner",
    keywords: ["cbom", "inventory", "tls", "github", "repo", "audit", "rsa", "ecdsa"],
  },
  {
    group: "Work",
    label: "Score risk against policy",
    hint: "Risk engine · NIST, CNSA 2.0",
    href: "/scanner",
    keywords: ["nist", "cnsa", "hndl", "policy", "compliance", "score"],
  },
  {
    group: "Work",
    label: "Plan the migration",
    hint: "Outcome-optimized ordering (qrd-sim/1.0)",
    href: "/scanner",
    keywords: ["roadmap", "plan", "order", "qrd", "simulate", "migration"],
  },
  {
    group: "Work",
    label: "Verify an asset on-chain",
    hint: "Public record & Base Sepolia tx lookup — no wallet",
    href: "/v",
    keywords: ["tx", "transaction", "attestation", "base", "sepolia", "lookup", "asset"],
  },
  {
    group: "Work",
    label: "Quantum Readiness Passport",
    hint: "Separated discovered, planned & verified PQC identity",
    href: "/passport",
    keywords: ["identity", "cbom", "hash", "print", "tier", "passport"],
  },
  {
    group: "Work",
    label: "PQC Verification Lab",
    hint: "Live FIPS 203 ML-KEM, 204 ML-DSA & 205 SLH-DSA proofs",
    href: "/pqc-lab",
    keywords: ["fips", "203", "204", "205", "ml-kem", "ml-dsa", "slh-dsa", "kyber", "dilithium", "sphincs"],
  },
  {
    group: "Navigate",
    label: "Trust Ledger",
    hint: "Base Sepolia registries & evidence hash chain",
    href: "/ledger",
    keywords: ["chain", "hash", "registry", "eas", "audit", "anchor"],
  },
  {
    group: "Navigate",
    label: "Dashboard",
    hint: "Organization home",
    href: "/dashboard",
    keywords: ["home", "overview", "org", "posture"],
  },
  {
    group: "Navigate",
    label: "Enterprise Command Center",
    hint: "Multi-org posture, KMS & compliance controls",
    href: "/enterprise",
    keywords: ["kms", "multi-org", "governance", "sso", "rbac"],
  },
  {
    group: "Navigate",
    label: "Vendors",
    hint: "Vendor attestations portal",
    href: "/vendors",
    keywords: ["supply chain", "third-party", "supplier", "questionnaire"],
  },
  {
    group: "Navigate",
    label: "Certification",
    hint: "Verify PQC compliance certificates",
    href: "/certify",
    keywords: ["certificate", "offline", "python", "sdk", "proof"],
  },
  {
    group: "Navigate",
    label: "Pricing",
    hint: "Published tiers — free core, quoted assurance",
    href: "/pricing",
    keywords: ["plans", "tiers", "free", "cost", "enterprise", "quote"],
  },
  {
    group: "Navigate",
    label: "Evidence",
    hint: "OMB M-26-15 requirements mapped",
    href: "/evidence",
    keywords: ["omb", "m-26-15", "compliance", "regulation", "federal"],
  },
  {
    group: "Learn",
    label: "Why now",
    hint: "The quantum threat, honestly explained",
    href: "/why-now",
    keywords: ["shor", "grover", "harvest", "timeline", "deadline"],
  },
  {
    group: "Learn",
    label: "Research",
    hint: "Claims, measurements, and the tie",
    href: "/research",
    keywords: ["benchmark", "f1", "claims", "verdicts", "methodology", "paper"],
  },
  {
    group: "Learn",
    label: "Compare",
    hint: "Q-Trust against the alternatives",
    href: "/compare",
    keywords: ["alternatives", "vs", "comparison", "matrix"],
  },
  {
    group: "Learn",
    label: "Demo",
    hint: "The full walkthrough",
    href: "/demo",
    keywords: ["tour", "walkthrough", "sandbox", "preview"],
  },
  {
    group: "Learn",
    label: "Developers",
    hint: "SDKs, CLI, and the API",
    href: "/developers",
    keywords: ["api", "cli", "sdk", "rest", "docs", "python"],
  },
];

type GroupFilter = "All" | CommandItem["group"];
const GROUP_ORDER: CommandItem["group"][] = ["Work", "Navigate", "Learn"];
const FILTER_OPTIONS: GroupFilter[] = ["All", ...GROUP_ORDER];
const QUICK_SUGGESTIONS = ["scan", "verify", "fips", "pricing"];

export const COMMAND_PALETTE_OPEN_EVENT = "qtrust:open-command-palette";

function highlightMatch(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded-sm bg-quantum/20 px-0.5 text-quantum-soft">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

function scoreCommand(item: CommandItem, q: string): number {
  const label = item.label.toLowerCase();
  const hint = item.hint.toLowerCase();
  const href = item.href.toLowerCase();
  const keywords = (item.keywords ?? []).join(" ").toLowerCase();

  if (label === q) return 100;
  if (label.startsWith(q)) return 85;
  if (label.includes(q)) return 70;
  if (href.includes(q)) return 60;
  if (hint.includes(q)) return 45;
  if (keywords.includes(q)) return 30;
  if (item.group.toLowerCase().includes(q)) return 15;
  return 0;
}

function CommandPaletteTriggerButton({
  onClick,
}: {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      aria-label="Open command palette"
      onClick={onClick}
      className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-night-edge-strong bg-night-raised px-3 py-1.5 text-xs font-medium text-night-ink-soft transition-colors duration-[var(--dur-micro)] ease-brand hover:border-quantum/45 hover:bg-night-elevated hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft md:inline-flex"
    >
      <svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="4.75" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10.25 10.25 13.25 13.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      Search
      <kbd className="rounded border border-night-edge-strong bg-night px-1.5 py-0.5 font-mono text-[10px] leading-none text-night-ink-soft">
        ⌘K
      </kbd>
    </button>
  );
}

export function CommandPaletteTrigger() {
  return (
    <CommandPaletteTriggerButton
      onClick={() => window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_OPEN_EVENT))}
    />
  );
}

export function CommandPalette({ renderTrigger = true }: { renderTrigger?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpenRequest = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenRequest);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenRequest);
    };
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const updateQuery = useCallback((value: string) => {
    setQuery(value);
    setActiveIndex(0);
  }, []);

  const updateGroupFilter = useCallback((next: GroupFilter) => {
    setGroupFilter(next);
    setActiveIndex(0);
    inputRef.current?.focus();
  }, []);

  const matchedAll = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [...COMMANDS].sort(
        (a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
      );
    }
    return COMMANDS.map((item) => ({ item, score: scoreCommand(item, q) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return GROUP_ORDER.indexOf(a.item.group) - GROUP_ORDER.indexOf(b.item.group);
      })
      .map((entry) => entry.item);
  }, [query]);

  const groupCounts = useMemo(() => {
    const counts: Record<GroupFilter, number> = {
      All: matchedAll.length,
      Work: 0,
      Navigate: 0,
      Learn: 0,
    };
    for (const item of matchedAll) {
      counts[item.group] += 1;
    }
    return counts;
  }, [matchedAll]);

  const results = useMemo(() => {
    if (groupFilter === "All") return matchedAll;
    return matchedAll.filter((item) => item.group === groupFilter);
  }, [matchedAll, groupFilter]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`,
    );
    active?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex]);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      setQuery("");
      setGroupFilter("All");
      router.push(href);
    },
    [router],
  );

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = results[activeIndex];
      if (target) go(target.href);
    }
  };

  let renderedGroup: CommandItem["group"] | null = null;
  const trimmedQuery = query.trim();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {renderTrigger && (
        <Dialog.Trigger asChild>
          <CommandPaletteTriggerButton />
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Overlay className="qt-overlay fixed inset-0 z-50 bg-night/75" />
        <Dialog.Content
          aria-label="Command palette"
          data-surface="night"
          className="qt-palette fixed left-1/2 top-[11vh] z-50 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-night-edge-strong bg-night-raised shadow-[var(--shadow-popover-night)] focus-visible:outline-none"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search and jump to any part of Q-Trust.
          </Dialog.Description>
          <span className="sr-only" aria-live="polite">
            {results.length === 0
              ? "No matching commands"
              : `${results.length} commands available`}
          </span>

          {/* Search input row */}
          <div className="flex items-center gap-3 border-b border-night-edge px-4">
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-quantum-soft"
            >
              <circle cx="6.5" cy="6.5" r="4.75" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10.25 10.25 13.25 13.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              onKeyDown={onInputKeyDown}
              role="combobox"
              aria-expanded
              aria-controls="command-palette-listbox"
              aria-activedescendant={
                results[activeIndex] ? `command-option-${activeIndex}` : undefined
              }
              aria-label="Search commands and pages"
              placeholder="Search pages, FIPS proofs, CBOM, pricing…"
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent py-3.5 text-sm text-night-ink placeholder:text-night-ink-faint focus-visible:outline-none"
            />
            {trimmedQuery && (
              <button
                type="button"
                onClick={() => {
                  updateQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md border border-night-edge text-night-ink-soft transition-colors duration-[var(--dur-micro)] hover:border-night-edge-strong hover:bg-night-elevated hover:text-night-ink"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                  <path d="M2 2l6 6M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
            <kbd className="hidden shrink-0 rounded border border-night-edge-strong bg-night px-1.5 py-0.5 font-mono text-label leading-none text-night-ink-soft sm:inline-block">
              ESC
            </kbd>
          </div>

          {/* Group filter rail */}
          <div className="flex items-center justify-between gap-2 border-b border-night-edge bg-night/40 px-4 py-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter command categories">
              {FILTER_OPTIONS.map((group) => {
                const selected = groupFilter === group;
                const count = groupCounts[group];
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => updateGroupFilter(group)}
                    aria-pressed={selected}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2 py-0.5 text-micro font-medium transition-colors duration-[var(--dur-micro)] ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft",
                      selected
                        ? "border-quantum/40 bg-night-primary-surface text-quantum-soft"
                        : "border-transparent bg-transparent text-night-ink-soft hover:border-night-edge hover:bg-night-elevated/60 hover:text-night-ink",
                    )}
                  >
                    <span>{group}</span>
                    <span className="font-mono text-label tabular-nums opacity-75">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="hidden font-mono text-label tabular-nums text-night-ink-soft sm:inline">
              {results.length}/{COMMANDS.length}
            </span>
          </div>

          {/* Results list with subtle custom dark scrollbar */}
          <div
            ref={listRef}
            id="command-palette-listbox"
            role="listbox"
            aria-label="Commands"
            className="scrollbar-thin max-h-[46vh] overflow-y-auto overscroll-contain p-2"
          >
            {results.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-night-ink-soft" role="status">
                  Nothing matches “{trimmedQuery}”. Try a page name like “scan” or “verify”.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  {QUICK_SUGGESTIONS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setGroupFilter("All");
                        updateQuery(term);
                        inputRef.current?.focus();
                      }}
                      className="cursor-pointer rounded-md border border-night-edge bg-night px-2.5 py-1 font-mono text-micro text-night-ink-soft transition-colors duration-[var(--dur-micro)] hover:border-quantum/40 hover:text-quantum-soft"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              results.map((item, index) => {
                const showGroupHeader = !trimmedQuery && groupFilter === "All" && item.group !== renderedGroup;
                if (showGroupHeader) renderedGroup = item.group;
                const isSelected = index === activeIndex;
                const isCurrentRoute =
                  pathname === item.href ||
                  (item.href !== "/" && pathname?.startsWith(`${item.href}/`));
                return (
                  <div key={`${item.group}-${item.label}`}>
                    {showGroupHeader && (
                      <div
                        className={cn(
                          "flex items-center justify-between px-3 pb-1.5 pt-3 font-mono text-label font-semibold uppercase tracking-[0.18em] text-night-ink-soft",
                          index === 0 && "pt-1.5",
                        )}
                      >
                        <span>{item.group}</span>
                        <span className="rounded border border-night-edge bg-night px-1.5 py-0.5 font-mono text-label tabular-nums text-night-ink-soft">
                          {groupCounts[item.group]}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      id={`command-option-${index}`}
                      role="option"
                      aria-selected={isSelected}
                      data-index={index}
                      tabIndex={-1}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => go(item.href)}
                      className={cn(
                        "relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-[var(--dur-micro)] ease-brand",
                        isSelected
                          ? "bg-night-elevated text-night-ink ring-1 ring-inset ring-night-edge-strong"
                          : "text-night-ink-soft hover:bg-night-elevated/50 hover:text-night-ink",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-y-2 left-0 w-0.5 rounded-full bg-quantum transition-opacity duration-[var(--dur-micro)] motion-reduce:transition-none",
                          isSelected ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <div className="min-w-0 pl-1.5">
                        <span className="flex items-center gap-2 truncate font-medium">
                          <span className="truncate">{item.label}</span>
                          {isCurrentRoute && (
                            <span className="shrink-0 rounded border border-quantum/30 bg-night-primary-surface px-1.5 py-0.5 font-mono text-label uppercase tracking-wider text-quantum-soft">
                              here
                            </span>
                          )}
                        </span>
                        <span className="hidden truncate text-xs text-night-ink-soft sm:block">
                          {highlightMatch(item.hint, query)}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded border px-1.5 py-0.5 font-mono text-label transition-colors duration-[var(--dur-micro)]",
                          isSelected
                            ? "border-quantum/40 bg-night-primary-surface text-quantum-soft"
                            : "border-night-edge bg-night text-night-ink-soft",
                        )}
                      >
                        {item.href}
                      </span>
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer hints */}
          <div className="flex items-center justify-between border-t border-night-edge bg-night/40 px-4 py-2.5 text-micro text-night-ink-soft">
            <span className="inline-flex items-center gap-2">
              <kbd className="rounded border border-night-edge-strong bg-night px-1.5 py-0.5 font-mono text-label leading-none">
                ↑↓
              </kbd>
              navigate
              <kbd className="rounded border border-night-edge-strong bg-night px-1.5 py-0.5 font-mono text-label leading-none">
                ↵
              </kbd>
              open
            </span>
            <span>
              or{" "}
              <Link
                href="/scanner"
                onClick={() => setOpen(false)}
                className="underline decoration-night-edge-strong underline-offset-4 transition-colors hover:text-quantum-soft hover:decoration-quantum"
              >
                browse the scanner
              </Link>
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
