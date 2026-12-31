"use client";

/**
 * Scanner dashboard — scan targets for PQC vulnerabilities, view risk scores,
 * compliance status, migration roadmap, and evidence records.
 *
 * Endpoints used are the ones that actually exist on the backend:
 *   POST /v1/scan/full            POST /v1/risk/score
 *   POST /v1/compliance/evaluate  POST /v1/roadmap/generate
 *   POST /v1/evidence/create      POST /v1/evidence/verify
 * Panels marked "(client-side)" are computed locally from fetched data.
 *
 * Since TD-01 the per-tab bodies live in `./scanner/`: one module per tab
 * (scan-panel, risk-panel, compliance-panel, roadmap-panel, evidence-panel),
 * the shared state hook (use-scanner-state) and the shared types/helpers/
 * presentational pieces (shared, shared-ui). This file stays the composition
 * shell: tab state, the rail, the contextual strip, the result badges and the
 * three thin lab tabs (06–08).
 */
import { useEffect } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import SideChannelPanel from "@/components/side-channel-panel";
import { PlanningPanel } from "@/components/planning-panel";
import QuantumThreatPanel from "@/components/quantum-threat-panel";
import AnomalyPanel from "@/components/anomaly-panel";
import RLPlanViewer from "@/components/rl-plan-viewer";
import { OperatorAccessPanel } from "@/components/operator-access";
import { TABS, type TabId } from "./scanner/shared";

import { ScanPanel } from "./scanner/scan-panel";
import { RiskPanel } from "./scanner/risk-panel";
import { CompliancePanel } from "./scanner/compliance-panel";
import { RoadmapPanel } from "./scanner/roadmap-panel";
import { EvidencePanel } from "./scanner/evidence-panel";
import { useScannerState } from "./scanner/use-scanner-state";

export function ScannerDashboard() {
  const state = useScannerState();
  const { setTab } = state;

  // Guarded keyboard shortcuts (1-8) to switch scanner tabs when not typing.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = Number(event.key) - 1;
      if (Number.isInteger(idx) && idx >= 0 && idx < TABS.length) {
        setTab(TABS[idx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setTab]);

  /* ---- Render ---- */

  const activeTab = TABS.find((entry) => entry.id === state.tab) ?? TABS[0];

  /**
   * Per-tab result badges. A badge only appears when something actually exists
   * behind the tab, so it always answers "is there anything in there?" — never
   * a decorative zero. Rendered as a `::after` from `data-badge` so the tab's
   * text content (and therefore its accessible name) stays exactly the label.
   */
  const badges: Partial<Record<TabId, string>> = {};
  if (state.scanResult) badges.scan = String(state.scanResult.summary.totalFindings);
  if (state.riskScores.length > 0) badges.risk = String(state.riskScores.length);
  if (state.complianceReport) badges.compliance = `${state.complianceReport.scorePercent}%`;
  if (state.roadmap) badges.roadmap = String(state.roadmap.phases.length);
  if (state.evidenceVerify?.valid) badges.evidence = "✓";

  return (
    <Tabs.Root value={state.tab} onValueChange={(value) => state.setTab(value as TabId)}>
      {/* Surface bar: states up front which parts are open, and keeps the
          operator key reachable without making it the first thing a
          visitor reads. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <p className="flex items-center gap-2 text-micro text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          Verification, risk &amp; compliance open
          <span aria-hidden="true">·</span>
          <span>scans &amp; planner need an operator key</span>
        </p>
        <OperatorAccessPanel variant="strip" />
      </div>

      {/* Segmented rail.
          Desktop: a wrapping flex row. Eight labelled tabs do not fit 375px in
          one row, and the original single-row rail was silently clipped by the
          document's `overflow-x: clip` — no scrollbar, no affordance, trailing
          tabs unreachable. On phones it becomes a two-column grid instead, which
          is tidier than a ragged wrap and keeps every tab visible and tappable. */}
      <div className="sticky top-[4.25rem] z-20 -mx-1 mt-4 bg-canvas px-1 py-1.5">
        <Tabs.List
          aria-label="Scanner surfaces"
          className="grid grid-cols-2 gap-1 rounded-xl border border-border bg-canvas-raised p-1 shadow-[var(--shadow-control-light)] sm:flex sm:flex-wrap sm:items-center"
        >
          {TABS.map((entry) => {
            const Icon = entry.icon;
            const badge = badges[entry.id];
            return (
              <Tabs.Trigger
                key={entry.id}
                value={entry.id}
                data-badge={badge || undefined}
                className="qtab group inline-flex cursor-pointer items-center justify-start gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-muted-foreground transition duration-[var(--dur-micro)] ease-brand hover:bg-neutral-surface hover:text-foreground active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 focus-visible:ring-offset-1 data-[state=active]:bg-night data-[state=active]:text-night-ink data-[state=active]:hover:bg-night sm:px-3 sm:text-[13px]"
              >
                <Icon
                  className="h-3.5 w-3.5 shrink-0 opacity-60 transition-opacity group-data-[state=active]:opacity-100"
                  aria-hidden="true"
                />
                {entry.label}
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>
      </div>

      {/* Contextual strip describing the active workspace tab */}
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 border-t border-border pt-3">
        <p className="max-w-2xl text-xs leading-5 text-muted-foreground">
          {activeTab.purpose}
        </p>
        <p className="text-xs text-muted-foreground tabular-nums">
          {state.scanResult
            ? `${state.scanResult.summary.totalFindings} findings · ${state.scanResult.summary.algorithmsDetected.length} algorithms`
            : "No scan yet"}
        </p>
      </div>

      <ScanPanel state={state} />
      <RiskPanel state={state} />
      <CompliancePanel state={state} />
      <RoadmapPanel state={state} />
      <EvidencePanel state={state} />

      <Tabs.Content value="sidechannel" className="panel-in mt-5 focus-visible:outline-none">
        <div className="max-w-xl">
          <SideChannelPanel />
        </div>
      </Tabs.Content>

      <Tabs.Content value="planner" className="panel-in mt-5 focus-visible:outline-none">
        <div className="max-w-3xl">
          <PlanningPanel />
        </div>
      </Tabs.Content>

      <Tabs.Content value="lab" className="panel-in mt-5 focus-visible:outline-none">
        <div className="space-y-4">
          <QuantumThreatPanel />
          <AnomalyPanel />
          <RLPlanViewer />
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}
