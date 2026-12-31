import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, ScrollProgress } from "@/components/scroll-effects.client";
import { PageHero } from "@/components/ui/page-hero";
import { ScrollX } from "@/components/ui/scroll-x";
import { ArrowRightIcon, CheckIcon } from "@/app/icons";

export const metadata: Metadata = {
  // The root layout appends " · Q-Trust". Repeating the brand here produced
  // "… — Q-Trust · Q-Trust" in the tab and in search results.
  title: "The alternatives, compared",
  description:
    "A spreadsheet tracks. A scanner finds. Q-Trust makes the migration verifiable across teams, vendors, and years. An honest comparison of the options.",
  alternates: { canonical: "/compare" },
};

type Row = { capability: string; cells: string[] };

// Columns: Q-Trust, Spreadsheet, Point scanner, One-time audit.
const COLUMNS = ["Capability", "Q-Trust", "Spreadsheet", "Point scanner", "One-time audit"];
const ROWS: Row[] = [
  {
    capability: "Finds crypto in code, dependencies, binaries, endpoints, and config",
    cells: ["12+ languages + manifests", "Manual, partial", "Often code-only", "Snapshot only"],
  },
  {
    capability: "Ranks risk by exposure — not just the algorithm name",
    cells: ["GNN-ranked by impact", "No", "Rarely", "No"],
  },
  {
    capability: "Scores compliance (NIST 800-131A, CNSA 2.0) with a reason per control",
    cells: ["Yes, per control", "No", "No", "Static only"],
  },
  {
    capability: "Anchors evidence on-chain, independently verifiable",
    cells: ["EIP-712 · Base L2", "No", "No", "No"],
  },
  {
    capability: "Open verification — no wallet, no account required",
    cells: ["Yes", "n/a", "No", "No"],
  },
  {
    capability: "Vendor PQC-support attestations",
    cells: ["Yes", "No", "No", "No"],
  },
  {
    capability: "Auditable across reorgs and years",
    cells: ["Hash-only record", "Fragile", "No", "Stale at handoff"],
  },
];

export default function ComparePage() {
  return (
    <div className="bg-night text-night-ink">
      <ScrollProgress />
      <main>
        <PageHero
          tone="night"
          eyebrow="The alternatives, honestly"
          title={
            <>
              The difference between a report and a{" "}
              <span className="text-quantum-soft">record.</span>
            </>
          }
          subtitle="Plenty of tools will tell you what cryptography you run. Almost none make the migration provable to the people who have to trust it — your auditors, your vendors, your future selves. That is the gap Q-Trust closes."
        />

        <section className="bg-night" aria-labelledby="matrix-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <Reveal variant="rise">
              <h2
                id="matrix-heading"
                className="font-display mb-8 max-w-2xl text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
              >
                What each option actually covers
              </h2>
            </Reveal>
            <Reveal variant="rise" delay={80}>
              <div className="overflow-hidden rounded-2xl border border-night-edge bg-night-raised shadow-2xl shadow-black/30">
                <div
                  className="h-px w-full bg-gradient-to-r from-transparent via-quantum/60 to-transparent"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-edge bg-night/70 px-5 py-3">
                  <span className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft">
                    MATRIX.SPEC // 07 CAPABILITIES
                  </span>
                  <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
                    PORTABLE PROOF BENCHMARK
                  </span>
                </div>
                <ScrollX label="Comparison of migration approaches (scroll horizontally on small screens)">
                  <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Comparison of Q-Trust against a spreadsheet, a point scanner,
                      and a one-time audit across seven capabilities.
                    </caption>
                    <thead>
                      <tr className="border-b border-night-edge bg-night/50">
                        {COLUMNS.map((col, i) => (
                          <th
                            key={col}
                            scope="col"
                            className={`px-4 py-3.5 text-micro font-semibold uppercase tracking-[0.16em] ${
                              i === 1
                                ? "text-quantum-soft"
                                : "text-night-ink-soft"
                            } ${i === 0 ? "text-left" : "text-center"}`}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ROWS.map((row) => (
                        <tr
                          key={row.capability}
                          className="border-b border-night-edge align-top transition-colors hover:bg-night/60 motion-reduce:transition-none last:border-0"
                        >
                          <th
                            scope="row"
                            className="px-4 py-4 text-left font-medium text-night-ink"
                          >
                            {row.capability}
                          </th>
                          {row.cells.map((cell, i) => (
                            <td
                              key={i}
                              className={`px-4 py-4 text-center ${
                                i === 0
                                  ? "font-medium text-quantum-soft"
                                  : "text-night-ink-soft"
                              }`}
                            >
                              {i === 0 ? (
                                <span className="inline-flex items-center justify-center gap-1.5">
                                  <CheckIcon className="h-4 w-4 text-quantum-soft" aria-hidden="true" />
                                  {cell}
                                </span>
                              ) : (
                                cell
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollX>
              </div>
            </Reveal>
            <p className="mt-6 max-w-3xl text-xs leading-6 text-night-ink-soft">
              Q-Trust is the only option here that keeps the evidence portable: an
              attestation anchored on-chain can be checked by anyone, with no
              wallet and no platform account, long after the original team has
              moved on.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-night text-night-ink" aria-labelledby="compare-cta-heading">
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
                    id="compare-cta-heading"
                    className="font-display max-w-3xl text-3xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl"
                  >
                    See the gap <span className="text-quantum-soft">for yourself.</span>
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
                      href="/why-now"
                      className="inline-flex items-center gap-2 rounded-full border border-night-ink-soft/70 bg-night/60 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-quantum-soft/80 hover:bg-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      Why the threat is now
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
