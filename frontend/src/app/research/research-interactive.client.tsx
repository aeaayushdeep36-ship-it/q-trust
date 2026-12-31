"use client";

import { useMemo, useState } from "react";
import { StatusPill, type StatusTone } from "@/components/ui/status-pill";
import { ScrollX } from "@/components/ui/scroll-x";
import { CodeBlock } from "@/components/ui/code-block";

export type ClaimStatus =
  | "reproduced"
  | "not reproduced"
  | "misattributed"
  | "vacuous"
  | "falsified"
  | "verified";

export interface ResearchClaim {
  claim: string;
  status: ClaimStatus;
  measured: string;
}

export interface LanguageRow {
  language: string;
  n: string;
  f1: string;
  note: string;
}

const STATUS_TONE: Record<ClaimStatus, StatusTone> = {
  reproduced: "success",
  verified: "success",
  "not reproduced": "danger",
  falsified: "danger",
  misattributed: "warning",
  vacuous: "warning",
};

type FilterKey = "all" | "passed" | "failed" | "caveated";

const FILTERS: Array<{ key: FilterKey; label: string; match: (s: ClaimStatus) => boolean }> = [
  { key: "all", label: "All claims", match: () => true },
  {
    key: "passed",
    label: "Verified / Reproduced",
    match: (s) => s === "reproduced" || s === "verified",
  },
  {
    key: "failed",
    label: "Not reproduced / Falsified",
    match: (s) => s === "not reproduced" || s === "falsified",
  },
  {
    key: "caveated",
    label: "Misattributed / Vacuous",
    match: (s) => s === "misattributed" || s === "vacuous",
  },
];

export function ResearchClaimsTable({ claims }: { claims: ResearchClaim[] }) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const activeFilter = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const visible = useMemo(
    () => claims.filter((row) => activeFilter.match(row.status)),
    [claims, activeFilter],
  );

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter claims by verification status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((entry) => {
            const count = claims.filter((c) => entry.match(c.status)).length;
            const active = filter === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(entry.key)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 ${
                  active
                    ? "border-night bg-night text-night-ink"
                    : "border-border bg-canvas-raised text-muted-foreground hover:border-qtrust-600/40 hover:text-foreground"
                }`}
              >
                <span>{entry.label}</span>
                <span
                  className={`font-mono text-label tabular-nums ${
                    active ? "text-quantum-soft" : "text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="font-mono text-xs tabular-nums text-muted-foreground">
          Showing {visible.length} of {claims.length} claims
        </p>
      </div>

      <ScrollX
        label="Reproduction status table"
        className="mt-4 rounded-xl border border-border bg-canvas-raised"
      >
        <table className="w-full min-w-[46rem] text-left text-sm">
          <caption className="sr-only">
            Reproduction status of each headline claim in the paper
          </caption>
          <thead>
            <tr className="border-b border-border bg-canvas text-micro uppercase tracking-[0.14em] text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-semibold">
                Claim
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Status
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                Re-measured
              </th>
            </tr>
          </thead>
          <tbody key={filter} className="panel-in">
            {visible.map((row) => (
              <tr
                key={row.claim}
                className="border-b border-border transition-colors duration-[var(--dur-micro)] hover:bg-canvas/70 motion-reduce:transition-none last:border-0"
              >
                <th
                  scope="row"
                  className="max-w-[18rem] px-5 py-4 text-left align-top font-medium text-foreground"
                >
                  {row.claim}
                </th>
                <td className="whitespace-nowrap px-5 py-4 align-top">
                  <StatusPill tone={STATUS_TONE[row.status]}>{row.status}</StatusPill>
                </td>
                <td className="px-5 py-4 align-top text-micro leading-6 text-muted-foreground">
                  {row.measured}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollX>
    </div>
  );
}

type SortField = "f1" | "n";

function parseCount(raw: string): number {
  return Number(raw.replace(/,/g, "")) || 0;
}

export function ResearchLanguageTable({ rows }: { rows: LanguageRow[] }) {
  const [sortBy, setSortBy] = useState<SortField>("f1");
  const [desc, setDesc] = useState(true);

  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const av = sortBy === "f1" ? Number(a.f1) : parseCount(a.n);
      const bv = sortBy === "f1" ? Number(b.f1) : parseCount(b.n);
      return desc ? bv - av : av - bv;
    });
    return copy;
  }, [rows, sortBy, desc]);

  function toggleSort(field: SortField) {
    if (sortBy === field) {
      setDesc((prev) => !prev);
    } else {
      setSortBy(field);
      setDesc(true);
    }
  }

  return (
    <ScrollX label="Per-language F1 table" className="mt-12 rounded-xl border border-border bg-canvas-raised">
      <table className="w-full min-w-[38rem] text-left text-sm">
        <caption className="sr-only">
          Per-language F1 on the held-out split, re-measured from the shipped checkpoint
        </caption>
        <thead>
          <tr className="border-b border-border bg-canvas text-micro uppercase tracking-[0.14em] text-muted-foreground">
            <th scope="col" className="px-5 py-3 font-semibold">
              Language
            </th>
            <th
              scope="col"
              aria-sort={sortBy === "n" ? (desc ? "descending" : "ascending") : "none"}
              className="px-5 py-3 text-right font-semibold"
            >
              <button
                type="button"
                onClick={() => toggleSort("n")}
                className="inline-flex cursor-pointer items-center gap-1 uppercase tracking-[0.14em] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
              >
                Files {sortBy === "n" ? (desc ? "↓" : "↑") : ""}
              </button>
            </th>
            <th
              scope="col"
              aria-sort={sortBy === "f1" ? (desc ? "descending" : "ascending") : "none"}
              className="px-5 py-3 text-right font-semibold"
            >
              <button
                type="button"
                onClick={() => toggleSort("f1")}
                className="inline-flex cursor-pointer items-center gap-1 uppercase tracking-[0.14em] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
              >
                F1 {sortBy === "f1" ? (desc ? "↓" : "↑") : ""}
              </button>
            </th>
            <th scope="col" className="px-5 py-3 font-semibold">
              Distribution
            </th>
            <th scope="col" className="px-5 py-3 font-semibold">
              Note
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => {
            const val = Math.max(0, Math.min(1, Number(row.f1) || 0));
            return (
              <tr
                key={row.language}
                className="border-b border-border transition-colors duration-[var(--dur-micro)] hover:bg-canvas/70 motion-reduce:transition-none last:border-0"
              >
                <th scope="row" className="px-5 py-2.5 text-left font-medium text-foreground">
                  {row.language}
                </th>
                <td className="px-5 py-2.5 text-right font-mono tabular-nums text-muted-foreground">
                  {row.n}
                </td>
                <td className="px-5 py-2.5 text-right font-mono font-semibold tabular-nums text-foreground">
                  {row.f1}
                </td>
                <td className="w-36 px-5 py-2.5">
                  <div aria-hidden="true" className="h-1.5 w-28 overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full w-full origin-left rounded-full transition-transform duration-[var(--dur-bar)] ease-brand motion-reduce:transition-none ${
                        val >= 0.85
                          ? "bg-qtrust-700"
                          : val >= 0.65
                            ? "bg-qtrust-500"
                            : "bg-risk-medium"
                      }`}
                      style={{ transform: `scaleX(${val})` }}
                    />
                  </div>
                </td>
                <td className="px-5 py-2.5 text-micro text-muted-foreground">{row.note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </ScrollX>
  );
}

const REPRO_TABS = [
  {
    id: "quick",
    label: "Fast audit (~50 s)",
    command: `# Python 3.13 with torch, transformers, scikit-learn, torch-geometric, scipy
PY=python3

$PY scripts/paper_near_dup.py                    # full near-duplicate keys, ~40 s
$PY scripts/paper_codebert_reeval.py             # re-scores the shipped checkpoint, ~5 s
$PY scripts/paper_ceiling_audit.py               # 42-fold tie-aware ceiling, ~2 s
$PY scripts/paper_transparent_baselines.py       # logit / ridge ceilings, ~2 s`,
  },
  {
    id: "control",
    label: "Positive control (~13 min)",
    command: `# Synthetic enterprise DAG positive control (240 train / 60 test, 3 seeds, CPU)
python3 scripts/paper_positive_control.py \\
    --n-train 240 --n-test 60 --seeds 42 43 44 --epochs 80`,
  },
] as const;

export function ResearchReproTabs() {
  const [tab, setTab] = useState<(typeof REPRO_TABS)[number]["id"]>("quick");
  const current = REPRO_TABS.find((t) => t.id === tab) ?? REPRO_TABS[0];

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Reproduction script suites"
        className="inline-flex rounded-lg border border-night-edge bg-night-raised p-1"
      >
        {REPRO_TABS.map((entry) => {
          const active = tab === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(entry.id)}
              className={`cursor-pointer rounded-md px-3.5 py-1.5 font-mono text-xs font-medium transition duration-[var(--dur-micro)] ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft ${
                active
                  ? "bg-quantum/15 text-quantum-soft ring-1 ring-inset ring-quantum-soft/40"
                  : "text-night-ink-soft hover:text-night-ink"
              }`}
            >
              {entry.label}
            </button>
          );
        })}
      </div>

      <CodeBlock
        key={current.id}
        label={`Reproduction commands — ${current.label}`}
        className="panel-in mt-3 overflow-x-auto rounded-xl border border-night-edge bg-night-raised p-5 font-mono text-micro leading-6 text-night-ink"
      >
        {current.command}
      </CodeBlock>
    </div>
  );
}
