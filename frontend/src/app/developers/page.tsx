import type { Metadata } from "next";
import Link from "next/link";
import { ScrollProgress } from "@/components/scroll-effects.client";
import { CodeBlock } from "@/components/ui/code-block";
import { PageHero } from "@/components/ui/page-hero";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon } from "@/app/icons";
import { API_DOCS_URL } from "@/lib/api";

export const metadata: Metadata = {
  title: "Developer quickstart",
  description:
    "A copyable quickstart for the Q-Trust public API: verify attestations, read asset records, and anchor your own migration evidence. Plus a concrete scenario walkthrough.",
  alternates: { canonical: "/developers" },
};

const API_BASE = "https://qtrust-backend.vercel.app/api";
const EXAMPLE_ASSET = "0x125fad1d7f435ea1dfeb014bdcbbbe0636fe7043b1e4e4ac90975768e3d1a349";
const EXAMPLE_ORG = "0xE610569aE0352DC3262419bb051a86145f52875c";

const QUICKSTART = `# 1. Is the service healthy? (no key required)
curl ${API_BASE}/v1/health

# 2. Read a public attestation record (no key required)
curl ${API_BASE}/v1/assets/${EXAMPLE_ASSET}

# 3. Verify an asset's on-chain status (no key required)
curl ${API_BASE}/v1/assets/${EXAMPLE_ASSET}/verify

# 4. Pull an organization's migration summary (no key required)
curl ${API_BASE}/v1/orgs/${EXAMPLE_ORG}/summary

# 5. Write operations (scan, attest, issue credentials) require an API key:
#    export QTRUST_API_KEY=...   # request one via the API docs
curl -H "authorization: Bearer $QTRUST_API_KEY" \\
  ${API_BASE}/v1/write/assets -d '{"cbomHash":"0x…","orgDid":"did:qtrust:…"}'`;

const SCENARIO_STEPS = [
  {
    title: "The discovery",
    copy: "A regional bank’s crypto inventory flags RSA-2048 inside a payments binary that shipped 3 years ago, invisible to the certificate inventory and present in a dependency nobody owns anymore.",
  },
  {
    title: "The ranking",
    copy: "Q-Trust scores it CRITICAL: a reachable, externally-facing key protecting transaction approvals, not a dormant internal cert. The team fixes the one thing that matters first.",
  },
  {
    title: "The migration",
    copy: "They roll ML-KEM-768 for key establishment and re-issue the signing path with ML-DSA, tracking each step as a migration on the asset record.",
  },
  {
    title: "The proof",
    copy: "Each milestone anchors an evidence hash on Base. A year later, an auditor or regulator verifies the record with no wallet and no account, and sees exactly when and how the risk was closed.",
  },
];

export default function DevelopersPage() {
  return (
    <div className="bg-night text-night-ink">
      <ScrollProgress />
      <main>
        <PageHero
          tone="night"
          title="Build on a verifiable migration layer."
          subtitle="Q-Trust exposes a public API for verifying attestations and reading asset records, and a keyed API for writing to the chain. Start with curl."
        />

        <section className="bg-night" aria-labelledby="quickstart-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <h2
              id="quickstart-heading"
              className="font-display mb-8 max-w-2xl text-2xl font-semibold tracking-[-0.04em] text-night-ink sm:text-3xl"
            >
              Quickstart
            </h2>
            <div className="overflow-hidden rounded-xl border border-night-edge bg-night-raised">
              <CodeBlock
                label="Verify an attestation in 5 commands"
                className="overflow-x-auto bg-night-raised p-5 font-mono text-xs leading-6 text-night-ink"
              >
                <code>{QUICKSTART}</code>
              </CodeBlock>
            </div>
            <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-night-ink-soft">
              <span>
                Read endpoints are public. Write endpoints require an API key.
              </span>
              <a
                href={`${API_DOCS_URL.replace(/\/$/, "")}/docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-quantum-soft transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night motion-reduce:transition-none"
              >
                Full API reference
                <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>
        </section>

        <section
          className="border-t border-night-edge bg-canvas text-foreground"
          aria-labelledby="scenario-heading"
        >
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="mb-10 max-w-2xl">
              <h2
                id="scenario-heading"
                className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
              >
                A bank, a payments binary, and a key nobody owned.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SCENARIO_STEPS.map((step, index) => (
                <article
                  key={step.title}
                  className="flex h-full flex-col justify-between rounded-xl border border-border bg-canvas-raised p-6 transition hover:border-qtrust-800/30 motion-reduce:transition-none"
                >
                  <div>
                    <span className="text-xs font-medium text-qtrust-800">
                      Step {index + 1}
                    </span>
                    <h3 className="font-display mt-2.5 text-xl font-semibold tracking-[-0.03em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.copy}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-night text-night-ink" aria-labelledby="dev-cta-heading">
          <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="rounded-xl border border-night-edge bg-night-raised p-8 sm:p-10 lg:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <h2
                  id="dev-cta-heading"
                  className="font-display max-w-3xl text-3xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl"
                >
                  Verify it. Then build on it.
                </h2>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/scanner"
                    className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none"
                  >
                    Run a scan{" "}
                    <ArrowRightIcon
                      className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-2 rounded-full border border-night-ink-soft/70 bg-night/60 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:border-quantum-soft/80 hover:bg-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night-raised motion-reduce:transition-none"
                  >
                    Our honest self-audit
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
