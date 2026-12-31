import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CHAIN } from "@/lib/config";
import {
  ArrowRightIcon,
  BeakerIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  ShieldCheckIcon,
} from "@/app/icons";
import { JsonLd } from "@/components/json-ld";
import { ProductPreview } from "@/components/product-preview.client";
import { DemoSection } from "@/components/demo-section";
import { MigrationRace } from "@/components/migration-race";
import { ScrollProgress } from "@/components/scroll-effects.client";
import { VerifyBox } from "@/components/verify-box.client";
import { PublicStatsClient } from "@/components/stats-panel.client";
import { SmoothScroll } from "@/components/motion/smooth-scroll.client";
import { LatticeField } from "@/components/motion/lattice-field.client";
import { WorkflowStory } from "@/components/motion/workflow-story.client";
import { WordReveal } from "@/components/ui/word-reveal.client";
import { REGISTRY_CONTRACTS, SCANNER_COVERAGE, VERIFICATION_MODE } from "@/lib/public-stats";
import demoRecords from "@/lib/demo-records.json";

/**
 * Public links to the records the demo seed registered on Base Sepolia.
 */
function DemoRecords() {
  const records = demoRecords.records.filter((record) => record.assetId);
  if (!records.length) return null;
  return (
    <div className="mt-3 flex flex-col gap-2 px-1 text-xs text-night-ink-soft">
      <span className="font-medium text-night-ink-soft">
        Live on-chain records
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {records.map((record) => (
          <Link
            key={record.assetId}
            href={`/v/${record.assetId}`}
            className="whitespace-nowrap rounded-full border border-night-edge-strong bg-night-raised/70 px-3 py-1 font-medium text-night-ink-soft transition duration-[var(--dur-micro)] ease-brand hover:border-quantum-soft/70 hover:bg-quantum/10 hover:text-quantum-soft active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            {record.label.replace("Q-Trust ", "")}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      className="qtrust-hero relative -mt-[4.25rem] overflow-hidden bg-night"
      aria-labelledby="hero-heading"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <LatticeField className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-night-raised"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[88rem] px-5 pb-20 pt-[calc(4.25rem+3.5rem)] sm:px-8 sm:pt-[calc(4.25rem+5rem)] lg:px-12 lg:pb-28 lg:pt-[calc(4.25rem+6rem)]">
        <div className="grid js-hero items-center gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(26rem,0.88fr)] lg:gap-16">
          <div>
            <h1
              id="hero-heading"
              className="font-display text-hero max-w-5xl font-bold text-white [overflow-wrap:anywhere]"
            >
              <span className="hero-line-mask block">
                <span className="hero-line" style={{ "--line-index": 0 } as CSSProperties}>
                  Make trust
                </span>
              </span>
              <span className="hero-line-mask block">
                <span className="hero-line" style={{ "--line-index": 1 } as CSSProperties}>
                  verifiable.
                </span>
              </span>
            </h1>

            <div className="hero-enter hero-enter-delay">
              <p className="mt-7 max-w-xl text-base leading-7 text-night-ink-soft sm:text-lg sm:leading-8">
                The cryptographic migration layer for teams that need evidence, not promises. Discover
                vulnerable algorithms, prioritize the move to NIST FIPS 203/204/205, and anchor every milestone on-chain.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-2.5 rounded-lg bg-quantum-soft px-6 py-3 text-sm font-semibold text-night transition hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                  Start a migration{" "}
                  <ArrowRightIcon
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="#why"
                  className="inline-flex items-center gap-2 rounded-lg border border-night-edge-strong px-6 py-3 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-night-ink-soft hover:bg-night-raised active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  See how it works
                </Link>
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-night-ink-soft">
                <span>Base L2 ready</span>
                <span aria-hidden="true">·</span>
                <span>Hash-only on-chain</span>
                <span aria-hidden="true">·</span>
                <span>Open verification without a wallet</span>
              </div>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay">
            <VerifyBox />
            <div className="mt-4 flex items-center justify-between border-b border-night-edge px-1 pb-2.5 text-xs text-night-ink-soft">
              <span>Live verification surface</span>
              <span className="font-mono tabular-nums slashed-zero text-night-ink-soft">
                {CHAIN.name} / {CHAIN.id}
              </span>
            </div>
            <DemoRecords />
          </div>
        </div>

        <div className="mt-16 grid gap-4 border-t border-night-edge-strong pt-5 text-xs text-night-ink-soft sm:grid-cols-3 lg:mt-20">
          <div className="text-night-ink">1. Scan the estate</div>
          <div className="text-night-ink">2. Score the exposure</div>
          <div className="text-night-ink">3. Attest the progress</div>
        </div>
      </div>
    </section>
  );
}

function SignalStrip() {
  const signals = [
    "NIST FIPS 203 / 204 / 205",
    "CycloneDX CBOM",
    "EIP-712 gasless",
    "Base L2",
    "ML-KEM / ML-DSA / SLH-DSA",
    "Public verification",
  ];

  const row = (keyPrefix: string) => (
    <>
      {signals.map((signal) => (
        <span
          key={`${keyPrefix}-${signal}`}
          className="inline-flex items-center rounded-md border border-night-edge bg-night px-3 py-1 text-xs font-medium text-night-ink-soft"
        >
          {signal}
        </span>
      ))}
    </>
  );

  return (
    <div
      className="signal-strip border-y border-night-edge bg-night-raised"
      aria-label="Q-Trust capabilities"
    >
      <div className="mx-auto grid max-w-[88rem] items-center lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <div className="hidden items-center gap-2 border-r border-night-edge px-6 py-4 text-xs font-semibold text-quantum-soft lg:flex">
          {CHAIN.name} · Standards
        </div>

        <div className="overflow-hidden py-3.5">
          <div className="signal-fade">
            <div className="signal-track flex min-w-max items-center gap-3 px-4">
              {row("live")}
              <span aria-hidden="true" className="flex min-w-max items-center gap-3">
                {row("dup")}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/v"
          className="hidden items-center gap-2 border-l border-night-edge px-6 py-4 text-xs font-semibold text-night-ink-soft transition hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft lg:inline-flex"
        >
          Public verifier <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function WhySection() {
  const discoveryLayers = ["Code", "Packages", "Binaries", "TLS", "Config"] as const;
  const priorityBars = [
    {
      label: "RSA-2048 · edge",
      score: "88",
      status: "Critical",
      pct: "w-[88%]",
      barTone: "bg-risk-critical",
      textTone: "text-risk-critical",
    },
    {
      label: "ECDSA · signer",
      score: "68",
      status: "High",
      pct: "w-[68%]",
      barTone: "bg-risk-high",
      textTone: "text-risk-high",
    },
    {
      label: "ML-KEM · mobile",
      score: "22",
      status: "PQC ready",
      pct: "w-[22%]",
      barTone: "bg-risk-low",
      textTone: "text-risk-low",
    },
  ] as const;
  const stakeholders = ["Security", "Vendors", "Procurement", "Auditors"] as const;
  const handoffSteps = [
    { step: "01", title: "Scan", sub: "CBOM digest" },
    { step: "02", title: "Score", sub: "QRD optimal" },
    { step: "03", title: "Anchor", sub: "Base Sepolia" },
  ] as const;
  const proofPreviewRows = [
    { label: "CBOM digest", value: "sha256:9f4a…c81e", tone: "text-night-ink" },
    { label: "Priority rank", value: "QRD 0.88 · Wave 1", tone: "text-quantum-soft" },
    { label: "On-chain proof", value: "0x7b52…8141 · Verified", tone: "text-night-success" },
  ] as const;

  return (
    <section id="why" className="seam-night-to-canvas bg-canvas text-foreground" aria-labelledby="why-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-5 md:grid-cols-12">
          <article className="flex h-full flex-col justify-between rounded-xl border border-night-edge bg-night p-7 text-night-ink md:col-span-7 md:row-span-2 sm:p-10">
            <div>
              <h2
                id="why-heading"
                className="text-3xl font-semibold leading-[1.06] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
              >
                The hard part is coordination.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-night-ink-soft sm:text-base">
                A migration program is only as credible as the chain of evidence behind it. Q-Trust
                makes every handoff observable, comparable, and independently checkable.
              </p>

              <div
                aria-hidden="true"
                className="mt-8 rounded-xl border border-night-edge bg-night-raised p-4 text-xs"
              >
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:gap-2">
                  {handoffSteps.map((node, index) => (
                    <div key={node.title} className="contents">
                      <div className="rounded-lg border border-night-edge bg-night px-3.5 py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-white">{node.title}</span>
                          <span className="font-mono text-[10px] text-quantum-soft">{node.step}</span>
                        </div>
                        <div className="mt-1 text-night-ink-soft">{node.sub}</div>
                      </div>
                      {index < handoffSteps.length - 1 ? (
                        <ArrowRightIcon
                          className="hidden h-3.5 w-3.5 shrink-0 text-night-ink-faint sm:block"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 rounded-lg border border-night-edge/80 bg-night/80 px-3.5 py-3">
                  <div className="flex items-center justify-between border-b border-night-edge/80 pb-2 font-mono text-[11px]">
                    <span className="text-night-ink-soft">Sample proof handoff</span>
                    <span className="text-quantum-soft">Hash-only · No raw source</span>
                  </div>
                  <dl className="mt-2.5 space-y-1.5 font-mono text-[11px]">
                    {proofPreviewRows.map((row) => (
                      <div key={row.label} className="flex items-center justify-between gap-3">
                        <dt className="text-night-ink-soft">{row.label}</dt>
                        <dd className={`tabular-nums ${row.tone}`}>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-night-edge pt-5">
              <Link
                href="/scanner"
                className="inline-flex items-center gap-2 text-sm font-semibold text-quantum-soft underline decoration-quantum-soft/40 underline-offset-8 transition duration-[var(--dur-micro)] ease-brand hover:text-quantum hover:decoration-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                See the scanner <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-canvas-raised p-6 md:col-span-5 sm:p-8">
            <div>
              <BeakerIcon className="h-5 w-5 text-qtrust-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-foreground">
                Inventory the invisible
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Find cryptography wherever it hides: source code, packages, binaries, network
                endpoints, and configuration.
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5" aria-hidden="true">
                {discoveryLayers.map((layer) => (
                  <span
                    key={layer}
                    className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {layer}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-canvas-raised p-6 md:col-span-5 sm:p-8">
            <div>
              <ChartBarIcon className="h-5 w-5 text-qtrust-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-foreground">
                Make risk actionable
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Move beyond a scary report. Rank assets by algorithm, reachability, sensitivity,
                and migration impact.
              </p>
              <div className="mt-5 space-y-2.5" aria-hidden="true">
                {priorityBars.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-foreground">{bar.label}</span>
                      <span className={`font-semibold tabular-nums ${bar.textTone}`}>
                        {bar.score} · {bar.status}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${bar.pct} ${bar.barTone}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-qtrust-300/60 bg-qtrust-50 px-6 py-5 md:col-span-12 sm:px-8 sm:py-6">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <ShieldCheckIcon className="h-5 w-5 shrink-0 text-qtrust-800" aria-hidden="true" />
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                    Carry proof forward
                  </h3>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Give security, vendors, procurement, and auditors the same record without exposing
                  the underlying evidence.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2 lg:items-end">
                <span className="font-mono text-[11px] text-qtrust-800">
                  Shared record · Zero raw evidence disclosed
                </span>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {stakeholders.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-qtrust-300/70 bg-canvas-raised px-3 py-1.5 text-xs font-semibold text-qtrust-800"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProductSection() {
  return (
    <section
      id="product"
      className="bg-canvas px-5 pb-20 text-foreground sm:px-8 sm:pb-28 lg:px-12 lg:pb-36"
      aria-labelledby="product-heading"
    >
      <div className="mx-auto max-w-[88rem]">
        <div className="mb-10 flex flex-col justify-between gap-5 border-t border-border pt-6 lg:flex-row lg:items-end">
          <h2
            id="product-heading"
            className="max-w-xl text-4xl font-semibold leading-[0.96] tracking-[-0.055em] sm:max-w-2xl sm:text-5xl lg:max-w-xl lg:text-6xl"
          >
            <WordReveal text="One system," />
            <br />
            <WordReveal text="the whole migration." delayMs={90} />
          </h2>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Explore the same surface your security team, engineering team, and auditors use to
            move from discovery to proof.
          </p>
        </div>
        <ProductPreview />
      </div>
    </section>
  );
}

function ProofSection() {
  const stats: Array<{ label: string; value: ReactNode; copy: string }> = [
    {
      label: "Registry contracts",
      value: REGISTRY_CONTRACTS,
      copy: "Shared state for assets, vendors, migrations, and audits.",
    },
    {
      label: "Scanner coverage",
      value: `${SCANNER_COVERAGE}+`,
      copy: "Source languages plus manifests, binaries, network, and config.",
    },
    {
      label: "Verification mode",
      value: VERIFICATION_MODE,
      copy: "No wallet or platform account needed to inspect a record.",
    },
  ];

  return (
    <section className="border-y border-border bg-canvas text-foreground" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h2
            id="proof-heading"
            className="max-w-3xl text-5xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-7xl"
          >
            <WordReveal text="A record that can leave the room." />
          </h2>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            Full evidence stays private or on IPFS. Q-Trust anchors only the minimum required to
            establish integrity: hashes, timestamps, identities, and references.
          </p>
        </div>

        <div className="mt-14 grid border-y border-border sm:grid-cols-3">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`py-8 sm:px-7 lg:py-10 ${
                index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : "sm:pl-0"
              }`}
            >
              <div className="text-xs font-semibold text-muted-foreground">
                {item.label}
              </div>
              <div className="mt-4 text-5xl font-semibold tracking-[-0.05em] tabular-nums text-foreground sm:text-6xl lg:text-7xl">
                {item.value}
              </div>
              <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold text-foreground">
          {[
            "EIP-712 gasless attestations",
            "UUPS + timelock governance",
            "CycloneDX + SARIF exports",
          ].map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-canvas-raised px-3.5 py-1.5"
            >
              <CheckBadgeIcon className="h-4 w-4 text-qtrust-700" aria-hidden="true" />
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function RaceSection() {
  return (
    <section
      id="race"
      className="seam-canvas-to-night border-t border-night-edge bg-night text-night-ink"
      aria-labelledby="race-heading"
    >
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="flex flex-col justify-between gap-6 border-t border-night-edge-strong pt-7 lg:flex-row lg:items-end">
          <h2
            id="race-heading"
            className="max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl"
          >
            <WordReveal text="Same estate. Two plans." />
            <br />
            <WordReveal text="Different exposure." className="text-night-ink-soft" delayMs={110} />
          </h2>
          <p className="max-w-sm text-sm leading-6 text-night-ink-soft">
            Ordering is not cosmetic. While a migration programme runs, every
            un-migrated asset keeps accumulating quantum risk, and when you
            migrate first changes how much accumulates in total.
          </p>
        </div>
        <div className="mt-12">
          <MigrationRace />
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="border-t border-night-edge bg-night text-night-ink" aria-labelledby="closing-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="rounded-xl border border-night-edge-strong bg-night-raised p-8 sm:p-12 lg:p-14">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <h2
              id="closing-heading"
              className="max-w-4xl text-4xl font-semibold leading-[0.96] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl"
            >
              Start with what you can prove.
            </h2>
            <div className="flex flex-wrap gap-3 border-t border-night-edge pt-6 lg:border-t-0 lg:pb-1 lg:pt-0">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 rounded-lg bg-quantum-soft px-6 py-3 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
              >
                Launch Q-Trust{" "}
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/scanner"
                className="inline-flex items-center gap-2 rounded-lg border border-night-edge-strong px-6 py-3 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-night-ink-soft hover:bg-night active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Run a scan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="bg-night text-night-ink">
      <SmoothScroll />
      <JsonLd />
      <ScrollProgress />
      <main>
        <Hero />
        <SignalStrip />
        <WhySection />
        <ProductSection />
        <WorkflowStory />
        <RaceSection />
        <DemoSection />
        <ProofSection />
        <PublicStatsClient />
        <ClosingSection />
      </main>
    </div>
  );
}
