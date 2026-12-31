import type { Metadata } from "next";
import Link from "next/link";
import { ScrollProgress } from "@/components/scroll-effects.client";
import { HorizontalTour } from "@/components/motion/horizontal-tour.client";
import { ArrowRightIcon } from "@/app/icons";
import { DemoWalkthroughPlayer } from "./demo-walkthrough.client";

export const metadata: Metadata = {
  title: "Product demo",
  description:
    "Watch Q-Trust scan a cryptographic estate, score quantum risk, assess compliance, and anchor evidence on-chain. A full narrated walkthrough plus a feature-by-feature tour.",
  alternates: { canonical: "/demo" },
};

const TOUR = [
  {
    src: "/media/02-scan.mp4",
    title: "Scan the estate",
    copy: "Collect a cryptographic inventory from source, dependencies, binaries, endpoints, and configs.",
  },
  {
    src: "/media/03-risk.mp4",
    title: "Quantum risk scores",
    copy: "Rank assets by algorithm, reachability, sensitivity, and migration impact rather than a flat list.",
  },
  {
    src: "/media/04-compliance.mp4",
    title: "Compliance assessment",
    copy: "Evaluate the estate against NIST SP 800-131A and CNSA 2.0, with a reason for every control.",
  },
  {
    src: "/media/05-roadmap.mp4",
    title: "Migration roadmap",
    copy: "Turn exposure into an ordered, business-aware sequence instead of another backlog.",
  },
  {
    src: "/media/01-verify.mp4",
    title: "Verify on-chain",
    copy: "Anchor evidence hashes to Base and let anyone verify the record with no wallet or account.",
  },
  {
    src: "/media/06-wallet.mp4",
    title: "Org dashboard",
    copy: "One workspace for security, engineering, and auditors to move from discovery to proof.",
  },
  {
    src: "/media/07-vendors.mp4",
    title: "Vendor portal",
    copy: "Vendors publish product PQC support and back the claim with on-chain attestations.",
  },
];

export default function DemoPage() {
  return (
    <div className="bg-night text-night-ink">
      <ScrollProgress />
      <main>
        {/* Unified above-the-fold dark theater hero + 3-minute walkthrough */}
        <section
          className="qt-dot-grid border-b border-night-edge bg-night"
          aria-labelledby="demo-hero-heading"
        >
          <div className="mx-auto max-w-[88rem] px-5 pb-14 pt-10 sm:px-8 sm:pt-12 lg:px-12 lg:pb-16">
            <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1
                  id="demo-hero-heading"
                  className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl"
                >
                  See Q-Trust run end to end.
                </h1>
                <p className="mt-3 text-sm leading-6 text-night-ink-soft sm:text-base sm:leading-7">
                  Watch discovery, risk scoring, compliance, migration planning, and on-chain
                  attestation in one continuous session — then scroll for the feature-by-feature tour.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-2 rounded-lg bg-quantum-soft px-5 py-2.5 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Try the scanner
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/v"
                  className="inline-flex items-center gap-2 rounded-lg border border-night-edge-strong bg-night-raised px-5 py-2.5 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/60 hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Verify a record
                </Link>
              </div>
            </div>

            <DemoWalkthroughPlayer />
          </div>
        </section>

        <HorizontalTour clips={TOUR} heading={<>One system for the whole migration.</>} />

        <section className="bg-night text-night-ink" aria-labelledby="demo-cta-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
            <div className="rounded-2xl border border-night-edge-strong bg-night-raised px-6 py-10 sm:px-10 sm:py-12 lg:px-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <h2
                  id="demo-cta-heading"
                  className="max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-4xl"
                >
                  Watch it once. Then run it on your own estate.
                </h2>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/scanner"
                    className="inline-flex items-center gap-2.5 rounded-lg bg-quantum-soft px-6 py-3 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none"
                  >
                    Run a scan{" "}
                    <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-lg border border-night-edge-strong px-6 py-3 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-night-ink-soft hover:bg-night active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none"
                  >
                    Launch app
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
