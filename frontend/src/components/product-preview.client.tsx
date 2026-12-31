"use client";

/**
 * Interactive Split-Stage Command Console — marketing-side workspace preview
 * with obsidian window chrome, sliding `role="tablist"` indicator, synced
 * 3-step vertical narrative rail on alabaster, and dark instrumentation stage.
 */
import { type KeyboardEvent, useRef, useState } from "react";
import { ChartBarIcon, CheckBadgeIcon, CpuChipIcon, ShieldCheckIcon } from "@/app/icons";

type ViewId = "inventory" | "risk" | "attestation";

const views: Array<{
  id: ViewId;
  index: string;
  label: string;
  railLabel: string;
  eyebrow: string;
  title: string;
  copy: string;
}> = [
  {
    id: "inventory",
    index: "01",
    label: "Inventory",
    railLabel: "Discover",
    eyebrow: "01 / Discover",
    title: "Every algorithm, mapped.",
    copy: "See the cryptographic estate as a living system instead of a one-time spreadsheet.",
  },
  {
    id: "risk",
    index: "02",
    label: "Risk engine",
    railLabel: "Prioritize",
    eyebrow: "02 / Prioritize",
    title: "Every exposure, ranked.",
    copy: "Turn algorithm, location, reachability, and sensitivity into a migration order your team can act on.",
  },
  {
    id: "attestation",
    index: "03",
    label: "Attestation",
    railLabel: "Prove",
    eyebrow: "03 / Prove",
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
      className="relative overflow-hidden rounded-[1.75rem] border border-night-edge bg-night shadow-[0_25px_80px_rgba(2,6,23,0.18)]"
    >
      {/* Top specular hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-quantum-soft/55 to-transparent"
      />

      {/* Obsidian Window Chrome Bar */}
      <div className="flex flex-col gap-3 border-b border-night-edge bg-night px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-quantum-soft" />
          </span>
          <span className="font-mono text-xs font-semibold text-night-ink">Q-Trust workspace</span>
          <span className="rounded-full border border-night-edge bg-night-raised px-2.5 py-0.5 font-mono text-label uppercase tracking-wider text-night-ink-soft">
            Preview · sample data
          </span>
        </div>

        <div
          className="relative grid grid-cols-3 rounded-lg border border-night-edge bg-night-raised p-1"
          role="tablist"
          aria-label="Product preview views"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-md bg-quantum/15 ring-1 ring-inset ring-quantum-soft/40 motion-reduce:transition-none"
            style={{
              transform: `translate3d(${activeIndex * 100}%, 0, 0) scaleX(1)`,
              transition: "transform 260ms var(--ease-glide)",
            }}
          />
          {views.map((view, idx) => (
            <button
              key={view.id}
              ref={(el) => {
                tabRefs.current[view.id] = el;
              }}
              id={`preview-tab-${view.id}`}
              type="button"
              role="tab"
              aria-controls={`preview-panel-${view.id}`}
              aria-selected={active === view.id}
              tabIndex={active === view.id ? 0 : -1}
              onClick={() => setActive(view.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative z-10 cursor-pointer rounded-md px-3 py-1.5 font-mono text-micro font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
                active === view.id ? "text-quantum-soft" : "text-night-ink-soft hover:text-night-ink"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split-Stage Body */}
      <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
        {/* Left Alabaster Narrative Rail */}
        <div className="flex flex-col justify-between border-b border-border bg-canvas p-6 text-foreground sm:p-8 lg:border-b-0 lg:border-r lg:p-9">
          <div>
            <div className="space-y-1.5" aria-label="Workspace workflow steps">
              {views.map((view) => {
                const isActive = view.id === active;
                return (
                  <button
                    key={view.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(view.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-700 ${
                      isActive
                        ? "border-border bg-canvas-raised text-foreground shadow-sm"
                        : "border-transparent bg-transparent text-muted-foreground hover:border-border/70 hover:bg-canvas-raised/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 font-mono text-xs font-semibold">
                      <span className={isActive ? "text-qtrust-800" : "text-muted-foreground"}>
                        {view.index}
                      </span>
                      <span aria-hidden="true" className="text-border">/</span>
                      <span>{view.railLabel}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-qtrust-700" : "bg-border"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-7 border-t border-border pt-6">
              <div className="font-mono text-label font-bold uppercase tracking-[0.22em] text-qtrust-800">
                {current.eyebrow}
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{current.copy}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-border pt-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-night text-quantum-soft">
              <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="text-xs font-semibold text-foreground">One source of truth</div>
              <div className="mt-0.5 text-micro text-muted-foreground">Updated from your latest scan</div>
            </div>
          </div>
        </div>

        {/* Right Dark Instrumentation Stage */}
        <div
          role="tabpanel"
          id={`preview-panel-${active}`}
          aria-labelledby={`preview-tab-${active}`}
          tabIndex={0}
          className="bg-night p-5 text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-quantum sm:p-7 lg:p-10"
        >
          <div className="flex items-center justify-between border-b border-night-edge pb-3.5 font-mono text-label uppercase tracking-[0.2em] text-night-ink-soft">
            <span>Organization / acme-finance</span>
            <span className="text-quantum-soft">● synced 2m ago</span>
          </div>
          <div key={active} className="panel-in">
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
    </div>
  );
}

function InventoryView() {
  return (
    <div className="mt-7">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {[
          { label: "Assets", value: "284", accent: "bg-quantum-soft" },
          { label: "At risk", value: "39", accent: "bg-night-danger" },
          { label: "PQC ready", value: "68%", accent: "bg-night-success" },
        ].map((item) => (
          <div
            key={item.label}
            className="relative overflow-hidden rounded-xl border border-night-edge bg-night-raised p-3 sm:p-4"
          >
            <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 ${item.accent}`} />
            <div className="font-mono text-label uppercase tracking-wider text-night-ink-soft">
              {item.label}
            </div>
            <div className="mt-2 font-mono text-xl font-semibold tracking-tight tabular-nums text-night-ink sm:text-2xl">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center gap-3 rounded-xl border border-night-edge/80 bg-night-raised/60 px-3.5 py-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-night-edge bg-night">
              <CpuChipIcon className="h-4 w-4 text-quantum-soft" aria-hidden="true" />
            </div>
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
    <div className="mt-7">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-5xl font-semibold tracking-[-0.06em] tabular-nums text-night-ink">
            39
          </div>
          <div className="mt-1 text-xs text-night-ink-soft">assets need attention</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold text-night-ink">High exposure</div>
          <div className="mt-1 font-mono text-label text-quantum-soft">risk model v3.2</div>
        </div>
      </div>

      <div className="relative mt-7 h-3 overflow-hidden rounded-full bg-night-raised">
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

      <div className="mt-7 grid grid-cols-3 gap-3">
        {[
          { label: "Critical", value: "08", accent: "border-night-danger" },
          { label: "High", value: "17", accent: "border-night-warning" },
          { label: "Medium", value: "14", accent: "border-quantum-soft" },
        ].map((item) => (
          <div
            key={item.label}
            className={`rounded-xl border border-night-edge border-l-2 ${item.accent} bg-night-raised px-3.5 py-3`}
          >
            <div className="font-mono text-2xl font-semibold tabular-nums text-night-ink">
              {item.value}
            </div>
            <div className="mt-1 font-mono text-label uppercase tracking-wider text-night-ink-soft">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AttestationView() {
  return (
    <div className="mt-7">
      <div className="rounded-xl border border-night-success/30 bg-night-success-surface p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-night-success">
          <CheckBadgeIcon className="h-4 w-4" aria-hidden="true" /> Attestation verified
        </div>
        <div className="mt-3 break-all font-mono text-label leading-5 text-night-success-soft">
          0x7b52d7b29272207cab6c061ee4e58141…
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {[
          { label: "Evidence hash", value: "SHA-256 / anchored" },
          { label: "Network", value: "Base Sepolia" },
          { label: "Last migration", value: "2 days ago" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between border-b border-night-edge pb-3 text-xs"
          >
            <span className="text-night-ink-soft">{item.label}</span>
            <span className="font-mono font-medium text-night-ink">{item.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 font-mono text-micro font-semibold text-quantum-soft">
        <ChartBarIcon className="h-4 w-4" aria-hidden="true" /> Publicly verifiable record
      </div>
    </div>
  );
}
