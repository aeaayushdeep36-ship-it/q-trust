import type { Metadata } from "next";
import { CHAIN } from "@/lib/config";
import { ScannerDashboard } from "@/components/scanner-dashboard";
import { PageHero } from "@/components/ui/page-hero";
import { SuiteSubnav } from "@/components/ui/suite-subnav";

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
        tone="night"
        surface="dots"
        compact
        title="Scan the estate and prove the migration."
        subtitle="One workspace from inventory to attested remediation: find quantum-vulnerable cryptography, rank the exposure, test it against policy, sequence the work, and anchor the record on-chain."
        badges={[
          { label: `${CHAIN.name} / ${CHAIN.id}`, tone: "quantum" },
          { label: "CycloneDX CBOM · SARIF", tone: "neutral" },
          { label: "NIST FIPS 203·204·205", tone: "neutral" },
        ]}
        aside={
          <div className="space-y-3">
            {/* Responsive 3-step operating loop card visible across all viewports */}
            <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-night-raised p-4 text-night-ink">
              <div className="flex items-center justify-between gap-3 border-b border-night-edge pb-2.5">
                <p className="text-xs font-semibold text-quantum-soft">
                  Operating loop
                </p>
                <span className="font-mono text-xs tabular-nums slashed-zero text-night-ink-soft">
                  {CHAIN.name}
                </span>
              </div>
              <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {LOOP.map((item) => (
                  <li key={item.step} className="min-w-0">
                    <p className="font-mono text-label tabular-nums text-quantum-soft">
                      {item.step}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-night-ink">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-4 text-night-ink-soft">{item.copy}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Concise operator-key & CLI scope note */}
            <p className="rounded-xl border border-night-edge bg-night/80 px-3.5 py-2.5 text-xs leading-5 text-night-ink-soft">
              Web scans run against server-mounted demo directories, so they
              need an operator key (see Operator access below) only if the
              deployment has one configured; an unconfigured development
              deployment stays open. Verification, risk scoring and compliance
              evaluation are open to every visitor with no account, wallet, or
              key. For live TLS host scans of your own network, use the{" "}
              <code className="rounded border border-night-edge bg-night-raised px-1.5 py-0.5 font-mono text-label text-quantum-soft">
                crypto-inspector
              </code>{" "}
              CLI (quick start in the README).
            </p>
          </div>
        }
      />

      <SuiteSubnav current="/scanner" />

      <div className="mx-auto max-w-[86rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
        <ScannerDashboard />
      </div>
    </main>
  );
}
