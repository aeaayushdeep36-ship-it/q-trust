import type { Metadata } from "next";
import Link from "next/link";

import { DeadlineCountdown } from "@/components/deadline-countdown";
import { Reveal, ScrollProgress } from "@/components/scroll-effects.client";
import { SmoothScroll } from "@/components/motion/smooth-scroll.client";
import { PageHero } from "@/components/ui/page-hero";
import { ArrowRightIcon, BeakerIcon, DocumentCheckIcon, ShieldCheckIcon } from "@/app/icons";

export const metadata: Metadata = {
  title: "Evidence for the PQC mandate: OMB M-26-15",
  description:
    "OMB M-26-15 requires federal agencies to maintain cryptographic inventories and submit phased migration plans with evidence. Q-Trust produces exactly that: CBOM inventories, outcome-ordered plans, and publicly verifiable on-chain attestations.",
  alternates: { canonical: "/evidence" },
};

/**
 * The regulatory-wedge page (Persuade mode, PRODUCT.md).
 *
 * Every requirement statement is a paraphrase of the published guidance —
 * no invented quotes, no invented numbers (DESIGN.md craft floor, rule 7).
 * Planning claims carry their simulation framing (E-09); evidence claims
 * point at the public verification surface.
 */

const REQUIREMENTS = [
  {
    icon: BeakerIcon,
    requirement: "Maintain a cryptographic inventory",
    copy: "Agencies must know every algorithm, key, and certificate they run — and keep that inventory current.",
    answer: "The inspector produces a CycloneDX 1.7 CBOM from TLS, SSH, source, manifests, and binaries — one command, no account, and a GitHub Action for continuous inventory in CI.",
    proof: "pip install qtrust-inspector · cbom-action · CycloneDX + SARIF exports",
  },
  {
    icon: DocumentCheckIcon,
    requirement: "Prioritize the highest-risk assets",
    copy: "Scarce migration capacity goes to the assets whose exposure is largest and whose data lives longest.",
    answer: "The risk engine scores every asset against NIST and CNSA 2.0 timelines; the outcome-based planner orders the queue by measured quantum-risk-days, not by guesswork.",
    proof: "42-estate leave-one-out: the learned ordering reaches the simulation optimum (ratio 1.0000 vs 1.0473 for the priority formula, Wilcoxon p = 1.7×10⁻⁸ — experiment E-09, simulation-grounded)",
  },
  {
    icon: ShieldCheckIcon,
    requirement: "Submit phased migration plans with evidence",
    copy: "A plan on letterhead is a claim. The memo's deliverable is a plan you can substantiate.",
    answer: "Every scan, migration step, and vendor claim is hash-anchored on Base L2 with EIP-712 signatures and Merkle-proof revocation — verifiable by your auditor with no wallet and no platform account.",
    proof: "11 UUPS registries · 7-day timelock governance · public verification at /v",
  },
];

const EVIDENCE_CHAIN = [
  { step: "Scan", copy: "The inspector hashes the CBOM — raw evidence stays private." },
  { step: "Anchor", copy: "The hash, not the data, is signed EIP-712 and written to Base L2." },
  { step: "Attest", copy: "Migrations and vendor claims become on-chain records under timelock governance." },
  { step: "Verify", copy: "Any auditor checks the record at /v — no wallet, no account, no trust in us." },
];

export default function EvidencePage() {
  return (
    <div className="bg-night text-night-ink">
      {/* Long-scroll narrative: same Lenis treatment as the landing page. */}
      <SmoothScroll />
      <ScrollProgress />
      <main>
        {/* Hero — the first screen answers what this is (craft floor, rule 6) */}
        <PageHero
          tone="night"
          eyebrow="OMB M-26-15 · June 2026 · Evidence, not assurances"
          title={
            <>
              The mandate asks
              <br />
              <span className="text-quantum-soft">for evidence.</span>
            </>
          }
          subtitle="Federal guidance now requires agencies to inventory their cryptography, prioritize the riskiest assets, and submit phased migration plans with evidence. Q-Trust produces all three — and the evidence is verifiable by anyone."
          actions={
            <div className="flex flex-wrap gap-3">
              <Link
                href="/scanner"
                className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                Start an inventory
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/v"
                className="inline-flex items-center gap-2 rounded-full border border-night-ink-soft/70 bg-night/60 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-quantum-soft/80 hover:bg-night-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                See a verified record
              </Link>
            </div>
          }
        />

        {/* Requirement mapping — Alabaster elevated cards */}
        <section
          id="requirements"
          className="bg-canvas px-5 py-20 text-foreground sm:px-8 sm:py-28 lg:px-12 lg:py-36"
          aria-labelledby="requirements-heading"
        >
          <div className="mx-auto max-w-[88rem]">
            <Reveal variant="rise">
              <div className="max-w-2xl">
                <p className="text-micro font-bold uppercase tracking-[0.28em] text-qtrust-800">
                  Three requirements, three deliverables
                </p>
                <h2
                  id="requirements-heading"
                  className="font-display mt-6 text-4xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-6xl"
                >
                  What the guidance asks for.
                </h2>
              </div>
            </Reveal>
            <div data-reveal-group className="mt-14 grid gap-4 lg:grid-cols-3">
              {REQUIREMENTS.map((item, index) => (
                <Reveal key={item.requirement} variant="rise" className="h-full">
                  <article className="group flex h-full min-h-[28rem] flex-col justify-between rounded-2xl border border-border bg-canvas-raised p-6 shadow-sm transition hover:border-qtrust-800/30 motion-reduce:transition-none">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-qtrust-800">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-qtrust-800/15 bg-qtrust-50 text-qtrust-800">
                          <item.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display mt-12 text-2xl font-semibold leading-tight tracking-[-0.045em] text-foreground">
                        {item.requirement}
                      </h3>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">{item.copy}</p>
                    </div>
                    <div className="mt-8">
                      <p className="text-sm leading-7 text-muted-foreground">{item.answer}</p>
                      <p className="mt-4 border-t border-border pt-3 font-mono text-micro leading-5 text-muted-foreground">
                        {item.proof}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <p className="mt-10 max-w-3xl text-xs leading-6 text-muted-foreground">
                Requirements paraphrased from Executive Order and OMB M-26-15,
                “Execution of the Migration to Post-Quantum Cryptography”
                (June 2026), and NIST IR 8547 (final, October 2026).
                Deadlines below are the published targets; the IR is now
                official NIST guidance.
              </p>
            </Reveal>
          </div>
        </section>

        {/* The evidence chain + countdown + Obsidian Architectural Grid Frame CTA */}
        <section
          className="bg-night px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
          aria-labelledby="chain-heading"
        >
          <div className="mx-auto max-w-[88rem]">
            <Reveal variant="rise">
              <div className="max-w-2xl">
                <p className="text-micro font-bold uppercase tracking-[0.28em] text-quantum-soft">
                  The evidence chain
                </p>
                <h2
                  id="chain-heading"
                  className="font-display mt-6 text-4xl font-semibold leading-[0.93] tracking-[-0.06em] text-night-ink sm:text-6xl"
                >
                  Hash in. Proof out.
                </h2>
              </div>
            </Reveal>
            {/* Hairline grid: the gap filler is the night edge colour, so seams align with borders. */}
            <div
              data-reveal-group
              className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-night-edge bg-night-edge sm:grid-cols-2 lg:grid-cols-4"
            >
              {EVIDENCE_CHAIN.map((s, i) => (
                <Reveal key={s.step} variant="rise" className="h-full">
                  <div className="flex h-full flex-col bg-night p-6">
                    <div className="font-mono text-label font-semibold text-quantum-soft">
                      0{i + 1}
                    </div>
                    <h3 className="font-display mt-3 text-lg font-semibold tracking-[-0.03em] text-night-ink">
                      {s.step}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-night-ink-soft">{s.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={140}>
              <DeadlineCountdown />
            </Reveal>
            <Reveal variant="rise" delay={180}>
              <div className="relative mt-16 overflow-hidden rounded-3xl border border-night-edge bg-night-raised px-6 py-10 sm:px-10 sm:py-12">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/70 to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="hero-grid pointer-events-none absolute inset-0 opacity-30"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <p className="font-mono text-label font-semibold uppercase tracking-[0.22em] text-quantum-soft">
                      EVIDENCE // START NOW
                    </p>
                    <h3 className="font-display mt-4 text-3xl font-semibold leading-[0.95] tracking-[-0.05em] text-night-ink sm:text-4xl">
                      Ready to anchor your first inventory?
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/scanner"
                      className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      Produce your first deliverable
                      <ArrowRightIcon
                        className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        aria-hidden="true"
                      />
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
