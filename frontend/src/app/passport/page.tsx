import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { QuantumPassportView } from "@/components/quantum-passport.client";
import { Reveal } from "@/components/scroll-effects.client";
import { PageHero } from "@/components/ui/page-hero";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "Quantum Readiness Passport",
  description:
    "Publicly verifiable Quantum Readiness Passport separating discovered cryptographic assets, migration candidates, and independently verified attestations.",
  alternates: { canonical: "/passport" },
};

export default function PassportPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="canvas"
        compact
        eyebrow={`Q-Trust Protocol · Readiness Identity · ${CHAIN.name} / ${CHAIN.id}`}
        title="Quantum Readiness Passport."
        subtitle="A verifiable cryptographic identity for Web3 protocols and organizations — strictly separating discovered assets, planned candidates, and independently attested PQC upgrades."
      >
        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/pqc-lab"
            className="inline-flex items-center gap-1.5 rounded-full bg-qtrust-800 px-4 py-2 font-semibold text-white transition hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Run live PQC verification lab{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Verify Tx Hash or Asset ID
          </Link>
          <Link
            href="/ledger"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Inspect Public Trust Ledger
          </Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[86rem] px-5 py-10 sm:px-8 lg:px-12">
        <Reveal variant="rise">
          <QuantumPassportView />
        </Reveal>
      </div>
    </main>
  );
}
