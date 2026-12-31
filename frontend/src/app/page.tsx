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
import { Reveal, ScrollProgress } from "@/components/scroll-effects.client";
import { VerifyBox } from "@/components/verify-box.client";
import { PublicStatsClient } from "@/components/stats-panel.client";
import { SmoothScroll } from "@/components/motion/smooth-scroll.client";
import { LatticeField } from "@/components/motion/lattice-field.client";
import { WorkflowStory } from "@/components/motion/workflow-story.client";
import { CountUp } from "@/components/ui/count-up.client";
import { WordReveal } from "@/components/ui/word-reveal.client";
import { REGISTRY_CONTRACTS, SCANNER_COVERAGE, VERIFICATION_MODE } from "@/lib/public-stats";
import { Aurora } from "@/components/ui/aurora";
import { MagneticButton } from "@/components/motion/magnetic-button.client";
import demoRecords from "@/lib/demo-records.json";

/**
 * Public links to the records the demo seed registered on Base Sepolia.
 */
function DemoRecords() {
  const records = demoRecords.records.filter((record) => record.assetId);
  if (!records.length) return null;
  return (
    <div className="mt-3 flex flex-col gap-2 px-1 text-micro text-night-ink-soft">
      <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
        Live on-chain records
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {records.map((record) => (
          <Link
            key={record.assetId}
            href={`/v/${record.assetId}`}
            className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-medium text-night-ink-soft transition hover:border-quantum-soft/70 hover:bg-quantum/10 hover:text-quantum-soft active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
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
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-night-raised/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
              <span className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft">
                NIST FIPS 203 · 204 · 205
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-hero max-w-5xl font-semibold text-white [overflow-wrap:anywhere]"
            >
              <span className="hero-line-mask block">
                <span className="hero-line" style={{ "--line-index": 0 } as CSSProperties}>
                  Make trust
                </span>
              </span>
              <span className="hero-line-mask block">
                <span className="hero-line text-quantum-soft" style={{ "--line-index": 1 } as CSSProperties}>
                  verifiable.
                </span>
              </span>
            </h1>

            <div className="hero-enter hero-enter-delay">
              <p className="mt-8 max-w-2xl text-lg leading-7 text-night-ink-soft sm:text-lg sm:leading-8">
                The cryptographic migration layer for teams that need evidence, not promises. Discover
                vulnerable algorithms, prioritize the move to PQC, and anchor every milestone on-chain.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                >
                  Start a migration{" "}
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="#why"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  See how it works
                </Link>
              </div>
              <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs text-night-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
                  Base L2 ready
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
                  Hash-only on-chain
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
                  Open verification — no wallet needed to verify
                </span>
              </div>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay">
            <VerifyBox />
            <div className="mt-4 flex items-center justify-between border-b border-white/10 px-1 pb-2.5 font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
              <span>Live verification surface</span>
              <span className="tabular-nums text-night-ink-soft">
                {CHAIN.name} / {CHAIN.id}
              </span>
            </div>
            <DemoRecords />
          </div>
        </div>

        {/* Top-bevelled 01/02/03 architectural rail */}
        <div className="relative mt-16 grid gap-4 border-t border-white/15 pt-5 text-xs text-night-ink-soft sm:grid-cols-3 lg:mt-20">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-quantum-soft/50 via-transparent to-transparent"
          />
          <div>
            <span className="font-mono font-semibold tabular-nums text-quantum-soft">01</span>
            <span className="ml-4 text-night-ink">Scan the estate</span>
          </div>
          <div>
            <span className="font-mono font-semibold tabular-nums text-quantum-soft">02</span>
            <span className="ml-4 text-night-ink">Score the exposure</span>
          </div>
          <div>
            <span className="font-mono font-semibold tabular-nums text-quantum-soft">03</span>
            <span className="ml-4 text-night-ink">Attest the progress</span>
          </div>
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
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-night/70 px-3.5 py-1 font-mono text-label font-semibold uppercase tracking-[0.18em] text-night-ink-soft"
        >
          <span className="h-1 w-1 rounded-full bg-quantum-soft" aria-hidden="true" />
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
        <div className="hidden items-center gap-2 border-r border-night-edge px-6 py-4 font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft lg:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
          {CHAIN.name} · STANDARDS
        </div>

        <div className="overflow-hidden py-3.5">
          <div className="signal-fade">
            <div className="signal-track flex min-w-max items-center gap-4 px-4">
              {row("live")}
              <span aria-hidden="true" className="flex min-w-max items-center gap-4">
                {row("dup")}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/v"
          className="hidden items-center gap-2 border-l border-night-edge px-6 py-4 font-mono text-label font-semibold uppercase tracking-[0.18em] text-night-ink-soft transition hover:text-quantum-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft lg:inline-flex"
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
    { label: "RSA-2048 · edge", pct: "w-[88%]", tone: "bg-qtrust-800" },
    { label: "ECDSA · signer", pct: "w-[68%]", tone: "bg-qtrust-600" },
    { label: "ML-KEM · mobile", pct: "w-[22%]", tone: "bg-qtrust-400" },
  ] as const;
  const stakeholders = ["Security", "Vendors", "Procurement", "Auditors"] as const;

  return (
    <section id="why" className="bg-canvas text-foreground" aria-labelledby="why-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div data-reveal-group className="grid gap-5 md:grid-cols-12">
          {/* Obsidian Lead Card (7 cols, 2 rows) */}
          <Reveal variant="rise" className="md:col-span-7 md:row-span-2">
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-night-edge bg-night p-7 text-night-ink shadow-xl sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/70 to-transparent"
              />
              <div>
                <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-quantum-soft">
                  Why Q-Trust
                </p>
                <h2
                  id="why-heading"
                  className="mt-6 text-3xl font-semibold leading-[0.98] tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl"
                >
                  The hard part is coordination.
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-night-ink-soft sm:text-base">
                  A migration program is only as credible as the chain of evidence behind it. Q-Trust
                  makes every handoff observable, comparable, and independently checkable.
                </p>

                {/* Embedded 3-node Scan -> Score -> Anchor chain-of-evidence schematic */}
                <div
                  aria-hidden="true"
                  className="mt-8 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-night-raised/80 p-4 font-mono text-label"
                >
                  {[
                    { idx: "01", title: "Scan", sub: "CBOM digest" },
                    { idx: "02", title: "Score", sub: "QRD optimal" },
                    { idx: "03", title: "Anchor", sub: "Base Sepolia" },
                  ].map((node) => (
                    <div key={node.idx} className="rounded-xl border border-white/10 bg-night px-3 py-3">
                      <div className="text-quantum-soft">{node.idx}</div>
                      <div className="mt-1 font-semibold text-white">{node.title}</div>
                      <div className="mt-0.5 text-night-ink-soft">{node.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-quantum-soft underline decoration-quantum-soft/40 underline-offset-8 transition hover:text-quantum hover:decoration-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  See the scanner <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Alabaster Card 01 */}
          <Reveal variant="rise" className="md:col-span-5">
            <article className="group card-lift flex h-full flex-col justify-between rounded-3xl border border-border bg-canvas-raised p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-light tracking-tight text-qtrust-800">01</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-canvas text-qtrust-700">
                    <BeakerIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-foreground">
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
                      className="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-label font-medium text-foreground"
                    >
                      {layer}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4">
                <div className="mb-3 text-label font-bold uppercase tracking-[0.2em] text-muted-foreground transition group-hover:text-foreground">
                  Outcome / visible by design
                </div>
                <span
                  className="block h-px w-full origin-left scale-x-[0.08] bg-qtrust-600 transition-transform duration-500 ease-brand group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </div>
            </article>
          </Reveal>

          {/* Alabaster Card 02 */}
          <Reveal variant="rise" className="md:col-span-5">
            <article className="group card-lift flex h-full flex-col justify-between rounded-3xl border border-border bg-canvas-raised p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-light tracking-tight text-qtrust-800">02</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-canvas text-qtrust-700">
                    <ChartBarIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-foreground">
                  Make risk actionable
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                  Move beyond a scary report. Rank assets by algorithm, reachability, sensitivity,
                  and migration impact.
                </p>
                <div className="mt-5 space-y-2" aria-hidden="true">
                  {priorityBars.map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="font-mono text-label text-muted-foreground">{bar.label}</div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div className={`h-full rounded-full ${bar.pct} ${bar.tone}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4">
                <div className="mb-3 text-label font-bold uppercase tracking-[0.2em] text-muted-foreground transition group-hover:text-foreground">
                  Outcome / visible by design
                </div>
                <span
                  className="block h-px w-full origin-left scale-x-[0.08] bg-qtrust-600 transition-transform duration-500 ease-brand group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </div>
            </article>
          </Reveal>

          {/* Full-width Blueprint Strip Card 03 */}
          <Reveal variant="rise" className="md:col-span-12">
            <article className="group card-lift rounded-3xl border border-qtrust-300/60 bg-qtrust-50 p-6 sm:p-8 lg:p-10">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl font-light tracking-tight text-qtrust-800">03</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-qtrust-300/60 bg-canvas-raised text-qtrust-800">
                      <ShieldCheckIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-label font-bold uppercase tracking-[0.2em] text-qtrust-800">
                      Outcome / visible by design
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em] text-foreground">
                    Carry proof forward
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Give security, vendors, procurement, and auditors the same record without exposing
                    the underlying evidence.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {stakeholders.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-qtrust-300/70 bg-canvas-raised px-3.5 py-1.5 font-mono text-xs font-semibold text-qtrust-800"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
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
          <div>
            <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-qtrust-800">
              Inside the workspace
            </p>
            <h2
              id="product-heading"
              className="mt-5 max-w-xl text-4xl font-semibold leading-[0.96] tracking-[-0.055em] sm:max-w-2xl sm:text-5xl lg:max-w-xl lg:text-6xl"
            >
              <WordReveal text="One system," />
              <br />
              <WordReveal text="the whole migration." delayMs={90} />
            </h2>
          </div>
          <Reveal variant="rise" delay={120}>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Explore the same surface your security team, engineering team, and auditors use to
              move from discovery to proof.
            </p>
          </Reveal>
        </div>
        <Reveal variant="rise" delay={100}>
          <ProductPreview />
        </Reveal>
      </div>
    </section>
  );
}

function ProofSection() {
  const stats: Array<{ index: string; label: string; value: ReactNode; copy: string }> = [
    {
      index: "01 / STATE",
      label: "Registry contracts",
      value: <CountUp to={REGISTRY_CONTRACTS} mode="reel" delayMs={120} />,
      copy: "Shared state for assets, vendors, migrations, and audits.",
    },
    {
      index: "02 / COVERAGE",
      label: "Scanner coverage",
      value: (
        <span>
          <CountUp to={SCANNER_COVERAGE} mode="reel" delayMs={120} />+
        </span>
      ),
      copy: "Source languages plus manifests, binaries, network, and config.",
    },
    {
      index: "03 / ACCESS",
      label: "Verification mode",
      value: VERIFICATION_MODE,
      copy: "No wallet or platform account needed to inspect a record.",
    },
  ];

  return (
    <section className="border-y border-border bg-canvas text-foreground" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-qtrust-800">
              Proof, by design
            </p>
            <h2
              id="proof-heading"
              className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.92] tracking-[-0.06em] sm:text-7xl"
            >
              <WordReveal text="A record that can leave the room." />
            </h2>
          </div>
          <Reveal variant="rise" delay={120}>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              Full evidence stays private or on IPFS. Q-Trust anchors only the minimum required to
              establish integrity: hashes, timestamps, identities, and references.
            </p>
          </Reveal>
        </div>

        {/* Typographic Monument Ledger */}
        <Reveal variant="rise" delay={120}>
          <div className="mt-16 grid border-y border-border sm:grid-cols-3">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className={`py-9 sm:px-7 lg:py-12 ${
                  index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : "sm:pl-0"
                }`}
              >
                <div className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-qtrust-800">
                  {item.index}
                </div>
                <div className="mt-2 text-micro font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {item.label}
                </div>
                <div className="mt-5 text-6xl font-semibold tracking-[-0.06em] tabular-nums text-foreground sm:text-7xl lg:text-8xl">
                  {item.value}
                </div>
                <p className="mt-5 max-w-xs text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal variant="rise" delay={180}>
          <div className="mt-10 flex flex-wrap items-center gap-3 text-xs font-semibold text-foreground">
            {[
              "EIP-712 gasless attestations",
              "UUPS + timelock governance",
              "CycloneDX + SARIF exports",
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-canvas-raised px-4 py-2"
              >
                <CheckBadgeIcon className="h-4 w-4 text-qtrust-700" aria-hidden="true" />
                {pill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RaceSection() {
  return (
    <section
      id="race"
      className="border-t border-night-edge bg-night text-night-ink"
      aria-labelledby="race-heading"
    >
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div className="flex flex-col justify-between gap-6 border-t border-white/15 pt-7 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-quantum-soft">
              The migration race
            </p>
            <h2
              id="race-heading"
              className="mt-6 max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl"
            >
              <WordReveal text="Same estate. Two plans." />
              <br />
              <WordReveal text="Different exposure." className="text-night-ink-soft" delayMs={110} />
            </h2>
          </div>
          <Reveal variant="rise" delay={120}>
            <p className="max-w-sm text-sm leading-6 text-night-ink-soft">
              Ordering is not cosmetic. While a migration programme runs, every
              un-migrated asset keeps accumulating quantum risk, and when you
              migrate first changes how much accumulates in total.
            </p>
          </Reveal>
        </div>
        <Reveal variant="rise" delay={120}>
          <div className="mt-12">
            <MigrationRace />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ClosingSection() {
  return (
    <section className="relative border-t border-white/10 bg-night text-night-ink" aria-labelledby="closing-heading">
      <Aurora />
      <div className="relative z-10 mx-auto max-w-[88rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <Reveal variant="rise">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-night-raised/55 p-8 backdrop-blur-sm sm:p-12 lg:p-16">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/70 to-transparent"
            />
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-quantum-soft">
                  Ready when you are
                </p>
                <h2
                  id="closing-heading"
                  className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.88] tracking-[-0.07em] text-white sm:text-7xl lg:text-8xl"
                >
                  Start with what
                  <br />
                  <span className="text-quantum-soft">you can prove.</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6 lg:border-t-0 lg:pb-2 lg:pt-0">
                <MagneticButton>
                  <Link
                    href="/dashboard"
                    className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
                  >
                    Launch Q-Trust{" "}
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </MagneticButton>
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Run a scan
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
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
