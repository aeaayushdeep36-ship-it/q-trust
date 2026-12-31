import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, ScrollProgress } from "@/components/scroll-effects.client";
import { SmoothScroll } from "@/components/motion/smooth-scroll.client";
import { DeadlineCountdown } from "@/components/deadline-countdown";
import { PageHero } from "@/components/ui/page-hero";
import { VideoFrame } from "@/components/ui/video-frame";
import {
  ArrowRightIcon,
  BeakerIcon,
  CpuChipIcon,
  ShieldCheckIcon,
} from "@/app/icons";

export const metadata: Metadata = {
  title: "Why now: the quantum threat, honestly explained",
  description:
    "Harvest-now-decrypt-later, the NIST PQC standards, and the real deadline. Why the hard part of post-quantum migration isn't the math — it's the coordination.",
  alternates: { canonical: "/why-now" },
};

const TIMELINE = [
  {
    year: "2016",
    title: "The threat model is named",
    copy: "NIST frames “harvest now, decrypt later”: adversaries can steal encrypted data today and wait for a cryptographically relevant quantum computer (CRQC) to break it.",
  },
  {
    year: "2022",
    title: "Shor’s algorithm, restated",
    copy: "A CRQC running Shor’s algorithm would break RSA and elliptic-curve cryptography — the key establishment and signatures most of the internet still relies on.",
  },
  {
    year: "2024",
    title: "Standards land",
    copy: "NIST publishes FIPS 203 (ML-KEM), 204 (ML-DSA), and 205 (SLH-DSA) — the first standardized post-quantum algorithms.",
  },
  {
    year: "2024–2026",
    title: "Inventories become mandates",
    copy: "OMB M-23-08 required agencies to inventory cryptographic assets; OMB M-26-15 (June 2026) goes further — phased migration plans with evidence, and Executive Order 14409 directs agencies to accelerate adoption with NIST IR 8547 (finalized October 2026) as the technical reference. The discovery-and-proof step most organizations have not done is now the deliverable.",
  },
  {
    year: "2030→",
    title: "The real deadline",
    copy: "CNSA 2.0 and national programs target the highest-priority systems first (2030–2035). The window to find and replace hidden keys is now, not at the deadline.",
  },
];

const STEPS = [
  {
    icon: BeakerIcon,
    title: "Find the cryptography",
    copy: "It hides in source, dependencies, binaries, network endpoints, and config — not just in a TLS certificate. You cannot migrate what you cannot see.",
  },
  {
    icon: CpuChipIcon,
    title: "Decide what matters",
    copy: "Not every RSA key is critical. Rank by algorithm, reachability, sensitivity, and migration impact so effort goes where exposure actually is.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Prove the move",
    copy: "Anchor evidence on-chain so the record survives the next audit, the next vendor, and the next reorganization — independently verifiable, no wallet required.",
  },
];

export default function WhyNowPage() {
  return (
    <div className="bg-night text-night-ink">
      {/* Long-scroll narrative: same Lenis treatment as the landing page. */}
      <SmoothScroll />
      <ScrollProgress />
      <main>
        {/* Hero */}
        <PageHero
          tone="night"
          eyebrow="The quantum threat, honestly"
          title={
            <>
              Why now — and what <span className="text-quantum-soft">actually breaks.</span>
            </>
          }
          subtitle="The math is solved. The standards exist. The open problem is coordination: finding cryptography you forgot you shipped, deciding what to move first, and proving it happened. Here is the threat in plain terms — and why a spreadsheet will not close it."
        />

        {/* Explainer video */}
        <section className="bg-night" aria-labelledby="explain-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <div className="mb-8 flex flex-col justify-between gap-4 border-t border-night-edge pt-6 sm:flex-row sm:items-end">
                <h2
                  id="explain-heading"
                  className="font-display max-w-xl text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
                >
                  Two minutes on what a quantum computer can — and cannot — do.
                </h2>
              </div>
            </Reveal>
            <Reveal variant="rise" delay={100}>
              <div className="overflow-hidden rounded-3xl border border-night-edge bg-night-raised shadow-2xl shadow-black/40">
                <div
                  className="h-px w-full bg-gradient-to-r from-transparent via-quantum/60 to-transparent"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between border-b border-night-edge px-5 py-3">
                  <p className="font-mono text-micro font-semibold uppercase tracking-[0.2em] text-quantum-soft">
                    EXPLAINER.BAY // 02:00 THREAT BRIEF
                  </p>
                  <span
                    className="h-2 w-2 rounded-full bg-quantum"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <VideoFrame
                    src="/media/qtrust-explainer.mp4"
                    title="The post-quantum threat, explained"
                    className="aspect-video border-night-edge"
                  >
                    A short, non-technical explainer on harvest-now-decrypt-later and
                    the migration window.
                  </VideoFrame>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Harvest now, decrypt later */}
        <section
          className="border-t border-night-edge bg-canvas text-foreground"
          aria-labelledby="harvest-heading"
        >
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div>
                  <p className="text-micro font-bold uppercase tracking-[0.28em] text-qtrust-800">
                    The core idea
                  </p>
                  <h2
                    id="harvest-heading"
                    className="font-display mt-5 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
                  >
                    Harvest now, decrypt later.
                  </h2>
                </div>
                <div className="space-y-5 text-sm leading-7 text-muted-foreground">
                  <p>
                    Your most sensitive data — health records, state secrets,
                    intellectual property, and long-lived financial agreements —
                    is encrypted today with algorithms a quantum computer would
                    break. An adversary does not need a quantum computer to start.
                    They only need to copy the ciphertext and wait.
                  </p>
                  <p>
                    That means the exposure clock started before the threat was
                    real. Any data encrypted now that must stay secret for a
                    decade is already at risk, regardless of when a CRQC arrives.
                  </p>
                  <p className="rounded-xl border border-border bg-canvas-raised p-5 text-foreground shadow-sm">
                    The defense is not “wait for the deadline.” It is to find the
                    vulnerable cryptography, replace it with standardized
                    post-quantum algorithms, and keep evidence that you did.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-night text-night-ink" aria-labelledby="timeline-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <p className="text-micro font-semibold uppercase tracking-[0.28em] text-quantum-soft">
                The window
              </p>
              <h2
                id="timeline-heading"
                className="font-display mt-5 max-w-2xl text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
              >
                It is not “someday.” It is a schedule.
              </h2>
            </Reveal>
            <Reveal variant="rise" delay={80}>
              <DeadlineCountdown />
            </Reveal>
            <div className="relative mt-14">
              <div
                className="absolute left-[1.05rem] top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-quantum-soft via-quantum to-qtrust-300 opacity-50 lg:block"
                aria-hidden="true"
              />
              <div className="space-y-3 lg:space-y-0" data-reveal-group>
                {TIMELINE.map((item, index) => (
                  <Reveal key={item.year} variant="rise">
                    <article className="relative grid gap-5 border-t border-night-edge py-7 lg:grid-cols-[7rem_1fr] lg:gap-10 lg:py-9">
                      <div className="flex items-start gap-4 lg:block">
                        <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-quantum-soft/50 bg-night text-label font-bold text-quantum-soft">
                          {index + 1}
                        </span>
                        <span className="mt-1 font-mono text-sm font-semibold text-quantum-soft lg:block">
                          {item.year}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-7 text-night-ink-soft">
                          {item.copy}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What PQC protects + the coordination problem */}
        <section
          className="border-t border-night-edge bg-canvas text-foreground"
          aria-labelledby="steps-heading"
        >
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <div className="mb-10 max-w-2xl">
                <p className="text-micro font-bold uppercase tracking-[0.28em] text-qtrust-800">
                  What actually has to happen
                </p>
                <h2
                  id="steps-heading"
                  className="font-display mt-5 text-3xl font-semibold tracking-[-0.05em] sm:text-4xl"
                >
                  The hard part was never the math.
                </h2>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3" data-reveal-group>
              {STEPS.map((step, index) => (
                <Reveal key={step.title} variant="rise" className="h-full">
                  <article className="flex h-full min-h-[18rem] flex-col justify-between rounded-2xl border border-border bg-canvas-raised p-6 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-qtrust-100 bg-qtrust-50 text-qtrust-800">
                          <step.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-micro font-semibold tracking-[0.2em] text-qtrust-800 tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-display mt-6 text-2xl font-semibold tracking-[-0.045em] text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">
                        {step.copy}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-night text-night-ink" aria-labelledby="why-cta-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <div className="relative overflow-hidden rounded-3xl border border-night-edge bg-night-raised p-8 sm:p-10 lg:p-12">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum/60 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="hero-grid pointer-events-none absolute inset-0 opacity-40"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <h2
                    id="why-cta-heading"
                    className="font-display max-w-3xl text-3xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl"
                  >
                    Start with what <span className="text-quantum-soft">you can prove.</span>
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/scanner"
                      className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      Run a scan{" "}
                      <ArrowRightIcon
                        className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/research"
                      className="inline-flex items-center gap-2 rounded-full border border-night-ink-soft/70 bg-night/60 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-quantum-soft/80 hover:bg-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      Read our honest self-audit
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
