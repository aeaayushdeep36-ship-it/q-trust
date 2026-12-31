import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, ScrollProgress } from "@/components/scroll-effects.client";
import { PageHero } from "@/components/ui/page-hero";
import { VideoFrame } from "@/components/ui/video-frame";
import { HorizontalTour } from "@/components/motion/horizontal-tour.client";
import { MagneticButton } from "@/components/motion/magnetic-button.client";
import { ArrowRightIcon } from "@/app/icons";

export const metadata: Metadata = {
  title: "Product demo",
  description:
    "Watch Q-Trust scan a cryptographic estate, score quantum risk, assess compliance, and anchor evidence on-chain. A full narrated walkthrough plus a feature-by-feature tour.",
  alternates: { canonical: "/demo" },
};

/* Clip copy is owned here (server) and passed verbatim into the tour — the
   client component is presentation-only. */
const TOUR = [
  {
    src: "/media/02-scan.mp4",
    title: "Scan the estate",
    copy: "Collect a cryptographic inventory from source, dependencies, binaries, endpoints, and configs.",
  },
  {
    src: "/media/03-risk.mp4",
    title: "Quantum risk scores",
    copy: "Rank assets by algorithm, reachability, sensitivity, and migration impact — not just a scary list.",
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
    copy: "Anchor evidence hashes to Base and let anyone verify the record — no wallet, no account.",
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

const CHAPTERS = [
  { time: "00:00", label: "Scan" },
  { time: "00:40", label: "Risk" },
  { time: "01:20", label: "Compliance" },
  { time: "02:00", label: "Roadmap" },
  { time: "02:40", label: "Verify" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-micro font-semibold uppercase tracking-[0.28em] text-quantum-soft">
      {children}
    </p>
  );
}

export default function DemoPage() {
  return (
    <div className="bg-night text-night-ink">
      <ScrollProgress />
      <main>
        {/* Hero */}
        <PageHero
          tone="night"
          eyebrow="Product demo"
          title={
            <>
              See Q-Trust run, <span className="text-quantum-soft">end to end.</span>
            </>
          }
          subtitle="A three-minute narrated walkthrough of the full loop — discovery, scoring, compliance, roadmap, and on-chain proof — followed by a feature-by-feature tour. No sign-up required to watch."
        />

        {/* Full walkthrough — Cinema-Framed Showcase Bay */}
        <section className="bg-night" aria-labelledby="walkthrough-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal>
              <div className="mb-8 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
                <div>
                  <Eyebrow>The full loop</Eyebrow>
                  <h2
                    id="walkthrough-heading"
                    className="mt-5 max-w-xl text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
                  >
                    From an invisible crypto estate to a verifiable record.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-night-ink-soft">
                  The same surface your security team, engineering, and auditors
                  use — shown in one continuous session.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="relative overflow-hidden rounded-3xl border border-night-edge bg-night-raised shadow-2xl shadow-black/40">
                {/* Top cyan specular hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-quantum-soft/80 to-transparent"
                />
                {/* Instrument header bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-edge px-5 py-3 font-mono text-label uppercase tracking-[0.2em] text-night-ink-soft">
                  <span className="inline-flex items-center gap-2 text-quantum-soft">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-quantum-soft"
                    />
                    DEMO.BAY // 03:00 FULL LOOP
                  </span>
                  <span className="text-night-ink-soft">1080P · NARRATED</span>
                </div>

                {/* Video frame */}
                <div className="p-3 sm:p-5">
                  <VideoFrame
                    src="/media/qtrust-demo.mp4"
                    title="Q-Trust full product walkthrough"
                    className="aspect-video"
                  >
                    Full narrated walkthrough — discovery → scoring → compliance →
                    roadmap → on-chain attestation.
                  </VideoFrame>
                </div>

                {/* 5-chapter strip */}
                <ol
                  aria-label="Walkthrough chapters"
                  className="grid grid-cols-2 border-t border-night-edge sm:grid-cols-5"
                >
                  {CHAPTERS.map((chapter, index) => (
                    <li
                      key={chapter.time}
                      className={`px-4 py-3 font-mono text-label ${
                        index > 0 ? "border-t border-night-edge sm:border-l sm:border-t-0" : ""
                      }`}
                    >
                      <span className="block tracking-[0.16em] text-quantum-soft">
                        {chapter.time}
                      </span>
                      <span className="mt-0.5 block font-sans text-xs font-medium text-night-ink">
                        {chapter.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Feature tour — pinned horizontal on desktop, plain grid otherwise. */}
        <HorizontalTour clips={TOUR} heading={<>One system for the whole migration.</>} />

        {/* CTA — Obsidian Architectural Grid Frame */}
        <section className="bg-night text-night-ink" aria-labelledby="demo-cta-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-night-edge bg-night-raised px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
                <div
                  className="hero-grid pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/60 to-transparent"
                />
                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div>
                    <Eyebrow>Next step</Eyebrow>
                    <h2
                      id="demo-cta-heading"
                      className="mt-4 max-w-3xl text-3xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl"
                    >
                      Watch it once.{" "}
                      <span className="text-night-ink-soft">
                        Then run it on your own estate.
                      </span>
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <MagneticButton>
                      <Link
                        href="/scanner"
                        className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        Run a scan{" "}
                        <ArrowRightIcon
                          className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                          aria-hidden="true"
                        />
                      </Link>
                    </MagneticButton>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      Launch app
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
