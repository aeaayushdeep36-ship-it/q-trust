"use client";

/**
 * Interactive Horizontal Command Console — marketing-side workspace preview
 * with obsidian window chrome, a single full-width 3-step horizontal tablist
 * (zero duplicate button sets), and a spacious dark instrumentation stage.
 */
import { type KeyboardEvent, useRef, useState } from "react";
import { ChartBarIcon, CheckBadgeIcon, CpuChipIcon, ShieldCheckIcon } from "@/app/icons";

type ViewId = "inventory" | "risk" | "attestation";

const views: Array<{
  id: ViewId;
  index: string;
  label: string;
  verb: string;
  title: string;
  copy: string;
}> = [
  {
    id: "inventory",
    index: "01",
    label: "Inventory",
    verb: "Discover",
    title: "Every algorithm, mapped.",
    copy: "See the cryptographic estate as a living system instead of a one-time spreadsheet.",
  },
  {
    id: "risk",
    index: "02",
    label: "Risk engine",
    verb: "Prioritize",
    title: "Every exposure, ranked.",
    copy: "Turn algorithm, location, reachability, and sensitivity into a migration order your team can act on.",
  },
  {
    id: "attestation",
    index: "03",
    label: "Attestation",
    verb: "Prove",
    title: "Every milestone, signed.",
    copy: "Make progress portable with evidence that can be verified by customers, vendors, and auditors.",
  },
];

const rows = [
  {
    name: "api-gateway / tls",
    algo: "RSA-2048",
    score: "87",
    status: "Migrate",
    tone: "bg-night-danger-surface text-night-danger ring-1 ring-inset ring-night-danger/30",
  },
  {
    name: "payments / signing",
    algo: "ECDSA P-256",
    score: "74",
    status: "Prioritize",
    tone: "bg-night-warning-surface text-night-warning ring-1 ring-inset ring-night-warning/30",
  },
  {
    name: "mobile / key exchange",
    algo: "ML-KEM-768",
    score: "12",
    status: "Ready",
    tone: "bg-night-success-surface text-night-success ring-1 ring-inset ring-night-success/30",
  },
];

export function ProductPreview() {
  const [active, setActive] = useState<ViewId>("inventory");
  const tabRefs = useRef<Record<ViewId, HTMLButtonElement | null>>({
    inventory: null,
    risk: null,
    attestation: null,
  });

  const activeIndex = Math.max(0, views.findIndex((view) => view.id === active));
  const current = views[activeIndex] ?? views[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % views.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + views.length) % views.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = views.length - 1;
    if (nextIdx === -1) return;
    event.preventDefault();
    const nextId = views[nextIdx].id;
    setActive(nextId);
    tabRefs.current[nextId]?.focus();
  }

  return (
    <div
      data-ui
      data-surface="night"
      className="overflow-hidden rounded-2xl border border-night-edge-strong bg-night text-night-ink shadow-[var(--shadow-header-night)]"
    >
      {/* Top Workspace Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-edge bg-night-raised px-5 py-3.5 sm:px-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-quantum" aria-hidden="true" />
          <span className="text-xs font-semibold text-night-ink">Q-Trust workspace</span>
          <span className="rounded-md border border-night-edge bg-night px-2 py-0.5 font-mono text-label text-night-ink-soft">
            Sample data
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-night-ink-soft">
          <span>acme-finance</span>
          <span aria-hidden="true" className="text-night-edge-strong">/</span>
          <span className="text-quantum-soft">synced 2m ago</span>
        </div>
      </div>

      {/* Single Horizontal 3-Step Selector (replaces duplicate header + sidebar buttons) */}
      <div
        className="relative grid grid-cols-1 divide-y divide-night-edge border-b border-night-edge bg-night-raised/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        role="tablist"
        aria-label="Product preview views"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[2px] w-1/3 bg-quantum transition-transform duration-[var(--dur-glide)] ease-glide motion-reduce:transition-none sm:block"
          style={{
            transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
          }}
        />
        {views.map((view, idx) => {
          const isSelected = active === view.id;
          return (
            <button
              key={view.id}
              ref={(el) => {
                tabRefs.current[view.id] = el;
              }}
              id={`preview-tab-${view.id}`}
              type="button"
              role="tab"
              aria-controls={`preview-panel-${view.id}`}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActive(view.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`group relative flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors duration-[var(--dur-micro)] ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-quantum-soft sm:px-7 ${
                isSelected
                  ? "bg-night text-night-ink"
                  : "bg-transparent text-night-ink-soft hover:bg-night/50 hover:text-night-ink"
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-label uppercase tracking-[0.16em]">
                  <span className={isSelected ? "text-quantum-soft" : "text-night-ink-soft"}>
                    {view.index}
                  </span>
                  <span className="text-night-ink-soft">
                    {view.verb}
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold tracking-tight">{view.label}</div>
              </div>
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-[var(--dur-micro)] ${
                  isSelected ? "bg-quantum" : "bg-night-edge-strong group-hover:bg-night-ink-faint"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Full-Width Horizontal Instrumentation Stage */}
      <div
        role="tabpanel"
        id={`preview-panel-${active}`}
        aria-labelledby={`preview-tab-${active}`}
        tabIndex={0}
        className="qt-dot-grid bg-night p-6 text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-quantum sm:p-8 lg:p-10"
      >
        {/* Active step narrative header */}
        <div
          key={`header-${active}`}
          className="panel-in flex flex-col gap-4 border-b border-night-edge pb-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-night-ink-soft">{current.copy}</p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-xl border border-night-edge bg-night-raised px-3.5 py-2.5 lg:self-auto">
            <ShieldCheckIcon className="h-4 w-4 shrink-0 text-quantum-soft" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-night-ink">One source of truth</div>
              <div className="text-micro text-night-ink-soft">Updated from your latest scan</div>
            </div>
          </div>
        </div>

        {/* Active view content */}
        <div key={`stage-${active}`} className="panel-in mt-6">
          {active === "inventory" ? (
            <InventoryView />
          ) : active === "risk" ? (
            <RiskView />
          ) : (
            <AttestationView />
          )}
        </div>
      </div>
    </div>
  );
}

function InventoryView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
      <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
        {[
          { label: "Assets", value: "284", note: "Indexed across repos & TLS" },
          { label: "At risk", value: "39", note: "Quantum-vulnerable primitives" },
          { label: "PQC ready", value: "68%", note: "NIST-aligned or safe" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-xl border border-night-edge bg-night-raised p-4 lg:flex-row lg:items-center"
          >
            <div>
              <div className="text-xs font-medium text-night-ink-soft">{item.label}</div>
              <div className="mt-0.5 hidden text-micro text-night-ink-soft lg:block">{item.note}</div>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums text-white lg:mt-0">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center gap-3 rounded-xl border border-night-edge bg-night-raised px-4 py-3.5 transition-colors duration-[var(--dur-micro)] hover:border-night-edge-strong"
          >
            <CpuChipIcon className="h-4 w-4 shrink-0 text-quantum-soft" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-xs font-medium text-night-ink">{row.name}</div>
              <div className="mt-0.5 font-mono text-label text-night-ink-soft">{row.algo}</div>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-night-ink-soft">
              {row.score}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 font-mono text-label font-semibold ${row.tone}`}>
              {row.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div className="rounded-xl border border-night-edge bg-night-raised p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="font-mono text-5xl font-semibold tracking-[-0.06em] tabular-nums text-white">
              39
            </div>
            <div className="mt-1 text-xs text-night-ink-soft">assets need attention</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-night-ink">High exposure</div>
            <div className="mt-1 font-mono text-label text-quantum-soft">risk model v3.2</div>
          </div>
        </div>

        <div className="relative mt-6 h-3 overflow-hidden rounded-full bg-night">
          <div
            className="grow-in-x h-full w-full origin-left rounded-full bg-gradient-to-r from-quantum-soft to-quantum"
            style={{ transform: "scaleX(0.68)" }}
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex justify-evenly">
            <span className="h-full w-px bg-night/70" />
            <span className="h-full w-px bg-night/70" />
            <span className="h-full w-px bg-night/70" />
          </span>
        </div>

        <div className="mt-3 flex justify-between font-mono text-label text-night-ink-soft">
          <span>Legacy crypto</span>
          <span>Migration ready</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
        {[
          { label: "Critical", value: "8", tone: "text-night-danger" },
          { label: "High", value: "17", tone: "text-night-warning" },
          { label: "Medium", value: "14", tone: "text-quantum-soft" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-xl border border-night-edge bg-night-raised px-4 py-3.5 lg:flex-row lg:items-center"
          >
            <div className="text-xs font-medium text-night-ink-soft">{item.label}</div>
            <div className={`mt-1 font-mono text-2xl font-semibold tabular-nums lg:mt-0 ${item.tone}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AttestationView() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
      <div className="flex flex-col justify-between rounded-xl border border-night-success/30 bg-night-success-surface p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-night-success">
            <CheckBadgeIcon className="h-4 w-4" aria-hidden="true" /> Attestation verified
          </div>
          <div className="mt-3 break-all font-mono text-label leading-5 tabular-nums slashed-zero text-night-success-soft">
            0x7b52d7b29272207cab6c061ee4e58141…
          </div>
        </div>
        <div className="mt-5 flex items-center gap-2 border-t border-night-success/20 pt-3.5 font-mono text-micro font-semibold text-quantum-soft">
          <ChartBarIcon className="h-4 w-4" aria-hidden="true" /> Publicly verifiable record
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-xl border border-night-edge bg-night-raised p-5">
        <div className="divide-y divide-night-edge">
          {[
            { label: "Evidence hash", value: "SHA-256 / anchored" },
            { label: "Network", value: "Base Sepolia" },
            { label: "Last migration", value: "2 days ago" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-3 text-xs first:pt-0 last:pb-0"
            >
              <span className="text-night-ink-soft">{item.label}</span>
              <span className="font-mono font-medium tabular-nums text-night-ink">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
