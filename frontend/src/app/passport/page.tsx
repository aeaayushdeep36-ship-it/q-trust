import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { QuantumPassportView } from "@/components/quantum-passport.client";
import { PageHero } from "@/components/ui/page-hero";
import { SuiteSubnav } from "@/components/ui/suite-subnav";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "Quantum Readiness Passport",
  description:
    "Publicly verifiable Quantum Readiness Passport separating discovered cryptographic assets, migration candidates, and independently verified attestations.",
  alternates: { canonical: "/passport" },
};

const TIER_SLOTS = [
  { code: "01", label: "Verified attestation", tone: "text-night-success" },
  { code: "02", label: "Planned candidate", tone: "text-night-warning" },
  { code: "03", label: "Exposed / review", tone: "text-night-danger" },
] as const;

export default function PassportPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="night"
        surface="dots"
        compact
        title="Quantum Readiness Passport"
        subtitle="A verifiable cryptographic identity for Web3 protocols and organizations that strictly separates discovered assets, planned candidates, and independently attested PQC upgrades."
        badges={[
          { label: `${CHAIN.name} / ${CHAIN.id}`, tone: "quantum" },
          { label: "Construct-valid separation", tone: "neutral" },
        ]}
        aside={
          <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-night-raised text-night-ink">
            <div className="flex items-center justify-between border-b border-night-edge px-4 py-2.5 text-xs">
              <span className="font-semibold text-quantum-soft">Passport schema plate</span>
              <span className="font-mono text-label tabular-nums slashed-zero text-night-ink-soft">
                3-tier isolation
              </span>
            </div>
            <ol className="divide-y divide-night-edge px-4">
              {TIER_SLOTS.map((slot) => (
                <li key={slot.code} className="flex items-center justify-between py-2.5 text-xs">
                  <span className="font-mono text-label tabular-nums text-night-ink-soft">
                    {slot.code}
                  </span>
                  <span className={`font-medium ${slot.tone}`}>{slot.label}</span>
                </li>
              ))}
            </ol>
            <div className="border-t border-night-edge bg-night px-4 py-2 font-mono text-[10px] tracking-[0.14em] tabular-nums slashed-zero text-night-ink-soft">
              QTRUST&lt;&lt;PASSPORT&lt;&lt;{CHAIN.id}&lt;&lt;CBOM&lt;&lt;HASH&lt;&lt;ONLY
            </div>
          </div>
        }
      >
        <div className="mt-5 flex flex-wrap gap-3 text-xs">
          <Link
            href="/pqc-lab"
            className="inline-flex items-center gap-1.5 rounded-lg bg-quantum-soft px-4 py-2 font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            Run live PQC verification lab{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 rounded-lg border border-night-edge-strong bg-night-raised px-4 py-2 font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/60 hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            Verify Tx Hash or Asset ID
          </Link>
          <Link
            href="/ledger"
            className="inline-flex items-center gap-1.5 rounded-lg border border-night-edge-strong bg-night-raised px-4 py-2 font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/60 hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            Inspect Public Trust Ledger
          </Link>
        </div>
      </PageHero>

      <SuiteSubnav current="/passport" />

      <div className="qt-print-surface mx-auto max-w-[86rem] px-5 py-8 sm:px-8 lg:px-12">
        <QuantumPassportView />
      </div>
    </main>
  );
}
