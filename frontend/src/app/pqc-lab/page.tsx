import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { PqcLabView } from "@/components/pqc-lab.client";
import { Reveal } from "@/components/scroll-effects.client";
import { PageHero } from "@/components/ui/page-hero";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "NIST PQC Verification Lab",
  description:
    "Live NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) key generation, signing, encapsulation, tamper checks, and classical benchmarks.",
  alternates: { canonical: "/pqc-lab" },
};

export default function PqcLabPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="canvas"
        compact
        eyebrow={`Q-Trust Protocol · NIST PQC Primitives · FIPS 203 / 204 / 205 · ${CHAIN.name}`}
        title="Post-Quantum Cryptography Lab."
        subtitle="Generate, sign, encapsulate, tamper-test, and benchmark real NIST post-quantum algorithms alongside classical Ed25519 and ECDSA baselines."
      >
        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/passport"
            className="inline-flex items-center gap-1.5 rounded-full bg-qtrust-800 px-4 py-2 font-semibold text-white transition hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            View Quantum Readiness Passport{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas-raised px-4 py-2 font-semibold text-foreground transition hover:border-qtrust-800 hover:text-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Verify Base Sepolia Asset or Tx Hash
          </Link>
        </div>
      </PageHero>

      <div className="mx-auto max-w-[86rem] px-5 py-10 sm:px-8 lg:px-12">
        <Reveal variant="rise">
          <PqcLabView />
        </Reveal>
      </div>
    </main>
  );
}
