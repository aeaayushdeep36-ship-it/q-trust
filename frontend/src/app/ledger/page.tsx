import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { TrustLedgerView } from "@/components/trust-ledger.client";
import { PageHero } from "@/components/ui/page-hero";
import { SuiteSubnav } from "@/components/ui/suite-subnav";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "Public Trust Ledger",
  description:
    "Live protocol transparency ledger: Base Sepolia registry addresses, tamper-evident SHA-256 evidence hash chain, issuer key history, and independently verifiable records.",
  alternates: { canonical: "/ledger" },
};

const SECONDARY_LINKS = [
  { href: "/passport", label: "Quantum Readiness Passport" },
  { href: "/pqc-lab", label: "PQC verification lab" },
  { href: "/certify", label: "Verify certification bundle" },
] as const;

export default function LedgerPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="night"
        surface="ledger"
        compact
        title="Public Trust Ledger"
        subtitle="Every claim Q-Trust makes is backed by inspectable state: deployed Base L2 registry proxies, the append-only evidence hash chain, and the issuer's public key history, open to any auditor without a wallet or account."
        badges={[
          { label: `${CHAIN.name} / ${CHAIN.id}`, tone: "quantum" },
          { label: "SHA-256 hash-linked", tone: "neutral" },
        ]}
        aside={
          <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-night-raised text-night-ink">
            <div className="flex items-center justify-between border-b border-night-edge px-4 py-2.5 text-xs">
              <span className="font-semibold text-quantum-soft">Chain anchor summary</span>
              <span className="font-mono text-label tabular-nums slashed-zero text-night-ink-soft">
                ID {CHAIN.id}
              </span>
            </div>
            <dl className="grid grid-cols-2 divide-x divide-night-edge px-4 py-3 text-xs">
              <div className="pr-3">
                <dt className="text-night-ink-soft">Governance</dt>
                <dd className="mt-1 font-mono font-semibold text-night-ink">UUPS · 7d timelock</dd>
              </div>
              <div className="pl-3">
                <dt className="text-night-ink-soft">Evidence store</dt>
                <dd className="mt-1 font-mono font-semibold text-night-ink">Hash-only · append</dd>
              </div>
            </dl>
          </div>
        }
      >
        <div className="mt-5 flex flex-wrap gap-3 text-xs">
          <Link
            href="/scanner"
            className="inline-flex items-center gap-1.5 rounded-lg bg-quantum-soft px-4 py-2 font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            Run a live scan{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          {SECONDARY_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-lg border border-night-edge-strong bg-night-raised px-4 py-2 font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/60 hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </PageHero>

      <SuiteSubnav current="/ledger" />

      <div className="mx-auto max-w-[86rem] px-5 py-8 sm:px-8 lg:px-12">
        <TrustLedgerView />
      </div>
    </main>
  );
}
