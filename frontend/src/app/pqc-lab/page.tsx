import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import { PqcLabView } from "@/components/pqc-lab.client";
import { PageHero } from "@/components/ui/page-hero";
import { SuiteSubnav } from "@/components/ui/suite-subnav";
import { CHAIN } from "@/lib/config";

export const metadata: Metadata = {
  title: "NIST PQC Verification Lab",
  description:
    "Live NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) key generation, signing, encapsulation, tamper checks, and classical benchmarks.",
  alternates: { canonical: "/pqc-lab" },
};

const NIST_REFERENCE = [
  { fips: "FIPS 203", param: "ML-KEM-768", sizes: "1,184 B pk · 1,088 B ct" },
  { fips: "FIPS 204", param: "ML-DSA-65", sizes: "1,952 B pk · 3,309 B sig" },
  { fips: "FIPS 205", param: "SLH-DSA-SHA2-128f", sizes: "32 B pk · 17,088 B sig" },
] as const;

export default function PqcLabPage() {
  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="night"
        surface="dots"
        compact
        title="Post-Quantum Cryptography Lab"
        subtitle="Generate, sign, encapsulate, tamper-test, and benchmark real NIST post-quantum algorithms alongside classical Ed25519 and ECDSA baselines."
        badges={[
          { label: "NIST FIPS 203 · 204 · 205", tone: "quantum" },
          { label: CHAIN.name, tone: "neutral" },
        ]}
        aside={
          <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-night-raised text-night-ink">
            <div className="flex items-center justify-between border-b border-night-edge px-4 py-2.5 text-xs">
              <span className="font-semibold text-quantum-soft">NIST standards reference</span>
              <span className="font-mono text-label text-night-ink-soft">Wire byte sizes</span>
            </div>
            <dl className="divide-y divide-night-edge px-4">
              {NIST_REFERENCE.map((item) => (
                <div key={item.fips} className="flex items-baseline justify-between gap-3 py-2.5 text-xs">
                  <dt className="min-w-0">
                    <span className="font-mono text-label text-quantum-soft">{item.fips}</span>
                    <span className="ml-2 font-mono font-semibold text-night-ink">{item.param}</span>
                  </dt>
                  <dd className="shrink-0 font-mono text-label tabular-nums slashed-zero text-night-ink-soft">
                    {item.sizes}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <div className="mt-5 flex flex-wrap gap-3 text-xs">
          <Link
            href="/passport"
            className="inline-flex items-center gap-1.5 rounded-lg bg-quantum-soft px-4 py-2 font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            View Quantum Readiness Passport{" "}
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/v"
            className="inline-flex items-center gap-1.5 rounded-lg border border-night-edge-strong bg-night-raised px-4 py-2 font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/60 hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
          >
            Verify Base Sepolia Asset or Tx Hash
          </Link>
        </div>
      </PageHero>

      <SuiteSubnav current="/pqc-lab" />

      <div className="mx-auto max-w-[86rem] px-5 py-8 sm:px-8 lg:px-12">
        <PqcLabView />
      </div>
    </main>
  );
}
