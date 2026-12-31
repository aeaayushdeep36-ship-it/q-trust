"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon } from "@/app/icons";

type GoalKey = "inventory" | "validate" | "certify" | "embed";

const GOALS: Array<{
  key: GoalKey;
  label: string;
  tier: string;
  price: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
}> = [
  {
    key: "inventory",
    label: "Inventory & self-hosted scanning",
    tier: "Open",
    price: "Free · MIT",
    summary:
      "Run the scanner across source, manifests, binaries, and TLS, export CycloneDX/SARIF, and verify public records with no account.",
    ctaLabel: "Open the scanner",
    ctaHref: "/scanner",
  },
  {
    key: "validate",
    label: "Audit an existing readiness score",
    tier: "Validity Report",
    price: "$15k–40k (published target)",
    summary:
      "Fixed-scope ceiling analysis, 8-mode construct-validity review, and an active labelling plan for one estate.",
    ctaLabel: "Read the evaluation method",
    ctaHref: "/research",
  },
  {
    key: "certify",
    label: "Issue verifiable counterparty certificates",
    tier: "Certification",
    price: "$60k–250k / yr (published target)",
    summary:
      "Validity-gated issuance (HTTP 409 on unsupported claims), signed Merkle bundle, Base anchor, and offline auditor verification.",
    ctaLabel: "Inspect the bundle verifier",
    ctaHref: "/certify",
  },
  {
    key: "embed",
    label: "Embed the validity layer in our product",
    tier: "OEM Licence",
    price: "from $250k / yr (exploratory)",
    summary:
      "Licence the validity gate and tie-aware labelling scheduler directly inside a third-party scanner or readiness platform.",
    ctaLabel: "Jump to OEM details",
    ctaHref: "#oem-heading",
  },
];

export function PricingFitSelector() {
  const [selected, setSelected] = useState<GoalKey>("inventory");
  const rec = GOALS.find((g) => g.key === selected) ?? GOALS[0];

  return (
    <div className="mb-10 rounded-xl border border-border bg-canvas-raised p-5 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-qtrust-700">
            Which tier fits my team?
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Pick your primary assurance goal — no fake calculator, just the exact published tier scope.
          </p>
        </div>

        <div role="group" aria-label="Primary assurance goal" className="flex flex-wrap gap-1.5">
          {GOALS.map((goal) => {
            const active = goal.key === selected;
            return (
              <button
                key={goal.key}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(goal.key)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition duration-[var(--dur-micro)] ease-brand active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 ${
                  active
                    ? "border-night bg-night text-night-ink"
                    : "border-border bg-canvas text-muted-foreground hover:border-qtrust-600/40 hover:text-foreground"
                }`}
              >
                {goal.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={rec.key}
        aria-live="polite"
        className="panel-in mt-5 flex flex-col justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-center"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground">
              Recommended: {rec.tier}
            </span>
            <span className="font-mono text-xs font-medium tabular-nums text-qtrust-700">
              {rec.price}
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-xs leading-6 text-muted-foreground">{rec.summary}</p>
        </div>
        <Link
          href={rec.ctaHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-canvas px-4 py-2 text-xs font-semibold text-foreground transition duration-[var(--dur-micro)] ease-brand hover:border-qtrust-700 hover:text-qtrust-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
        >
          {rec.ctaLabel}
          <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
