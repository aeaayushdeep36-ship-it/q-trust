import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { Reveal } from "@/components/scroll-effects.client";
import { TrustLedgerView } from "@/components/trust-ledger.client";
import { PageHero } from "@/components/ui/page-hero";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "Public Trust Ledger",
  description:
    "Live protocol transparency ledger: Base Sepolia registry addresses, tamper-evident SHA-256 evidence hash chain, issuer key history, and independently verifiable records.",
  alternates: { canonical: "/ledger" },
};

export default function LedgerPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="canvas"
        compact
        eyebrow={`Public transparency · S5 / X2 · ${CHAIN.name} / ${CHAIN.id}`}
        title="Public Trust Ledger."
        subtitle="Every claim Q-Trust makes is backed by inspectable state: deployed Base L2 registry proxies, the append-only evidence hash chain, and the issuer's public key history — open to any auditor without a wallet or account."
      >
        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/scanner"
            className="inline-flex items-center gap-1.5 rounded-full bg-qtrust-800 px-4 py-2 font-semibold text-white transition hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Run a live scan{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/passport"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Quantum Readiness Passport
          </Link>
          <Link
            href="/pqc-lab"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            PQC verification lab
          </Link>
          <Link
            href="/certify"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Verify certification bundle
          </Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[86rem] px-5 py-10 sm:px-8 lg:px-12">
        <Reveal variant="rise">
          <TrustLedgerView />
        </Reveal>
      </div>
    </main>
  );
}
