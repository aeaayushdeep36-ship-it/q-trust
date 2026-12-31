import type { Metadata } from "next";
import { CHAIN } from "@/lib/config";
import { ScannerDashboard } from "@/components/scanner-dashboard";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  // No "Q-Trust" here: the root layout's `title.template` appends `· Q-Trust`
  // to every child segment, so including it produced "… · Q-Trust · Q-Trust".
  title: "PQC Migration Scanner",
  alternates: { canonical: "/scanner" },
  description:
    "Comprehensive cryptographic asset scanning for post-quantum migration readiness. Detect vulnerable algorithms, assess risk, and plan your migration roadmap.",
};

/**
 * The scanner's operating loop, shown in the header instrument panel.
 *
 * These are the three things the surface below actually does — not marketing
 * steps. Keeping them adjacent to the tool (rather than only on the landing
 * page) means a visitor who arrives from a deep link still gets the mental
 * model before they see eight tabs.
 */
const LOOP = [
  { step: "01", label: "Inventory", copy: "Source, manifests, TLS" },
  { step: "02", label: "Score", copy: "Risk, policy, effort" },
  { step: "03", label: "Attest", copy: "Hash-anchored evidence" },
] as const;

export default function ScannerPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="canvas"
        compact
        eyebrow="Q-TRUST SCANNER"
        title={
          <>
            Scan the estate.
            <br />
            <span className="text-qtrust-800">Prove the migration.</span>
          </>
        }
        subtitle="One workspace from inventory to attested remediation: find quantum-vulnerable cryptography, rank the exposure, test it against policy, sequence the work, and anchor the record on-chain."
        badges={[
          { label: `${CHAIN.name} / ${CHAIN.id}`, tone: "teal" },
          { label: "CycloneDX CBOM · SARIF", tone: "neutral" },
          { label: "NIST FIPS 203·204·205", tone: "neutral" },
        ]}
        aside={
          <div className="space-y-3">
            {/* Desktop-only Obsidian 3-step operating loop console card */}
            <div className="hidden overflow-hidden rounded-xl border border-night-edge bg-night p-4 text-night-ink shadow-sm sm:block">
              <div className="flex items-center justify-between gap-3 border-b border-night-edge pb-2.5">
                <p className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft">
                  SCANNER.LOOP // 01→03
                </p>
                <span className="font-mono text-label uppercase tracking-[0.14em] text-night-ink-soft">
                  {CHAIN.name}
                </span>
              </div>
              <ol className="mt-3 grid grid-cols-3 gap-3">
                {LOOP.map((item) => (
                  <li key={item.step} className="min-w-0">
                    <p className="font-mono text-label font-semibold tracking-[0.16em] text-quantum">
                      {item.step}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-night-ink">{item.label}</p>
                    <p className="mt-0.5 text-micro leading-4 text-night-ink-soft">{item.copy}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Concise operator-key & CLI scope note */}
            <p className="rounded-lg border border-border bg-canvas-raised px-3.5 py-2.5 text-micro leading-5 text-muted-foreground">
              Web scans run against server-mounted demo directories, so they
              need an operator key (see Operator access below) — only if the
              deployment has one configured; an unconfigured development
              deployment stays open. Verification, risk scoring and compliance
              evaluation are open to every visitor, no account, no wallet, no
              key. For live TLS host scans of your own network, use the{" "}
              <code className="rounded bg-neutral-surface px-1 py-0.5 font-mono text-label text-foreground">
                crypto-inspector
              </code>{" "}
              CLI (quick start in the README).
            </p>
          </div>
        }
      />

      <div className="mx-auto max-w-[86rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <ScannerDashboard />
      </div>
    </main>
  );
}
