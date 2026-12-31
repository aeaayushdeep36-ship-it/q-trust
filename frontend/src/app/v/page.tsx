/**
 * Public verification entry point.
 *
 * This route is the destination of the "Verify" item in the primary navigation
 * on every page. Previously it had no form — it instructed visitors to paste an
 * asset ID into the browser address bar and otherwise just linked home, so the
 * most prominently advertised capability in the product was, in practice, a
 * dead end. It now performs the lookup itself.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRightIcon } from "@/app/icons";
import { JsonLd } from "@/components/json-ld";
import { CodeBlock } from "@/components/ui/code-block";
import { PageHero } from "@/components/ui/page-hero";
import { VerifyForm } from "@/components/verify-form.client";
import { TxVerifier } from "@/components/tx-verifier.client";
import { parseAssetId } from "@/lib/config";

export const metadata: Metadata = {
  title: "Verify an attestation",
  description:
    "Independently verify a Q-Trust attestation by asset ID. No wallet, no account: check on-chain status, organization, CBOM hash and timestamp directly against Base.",
  alternates: { canonical: "/v" },
};

const EXPLAINER = [
  {
    index: "01",
    label: "What it is",
    body: "A 32-byte on-chain identifier assigned when an asset's cryptographic inventory is first recorded. It is the only value needed to look up a record.",
  },
  {
    index: "02",
    label: "Where to find it",
    body: "Your migration report, the Q-Trust dashboard, or the link a vendor sends you. It always looks like 0x followed by 64 hexadecimal characters.",
  },
  {
    index: "03",
    label: "What you get back",
    body: "Verification status, the attesting organization, the CBOM hash, the anchor timestamp and the provenance chain from source to migration.",
  },
];

interface Props {
  searchParams: Promise<{ assetId?: string | string[]; tx?: string | string[] }>;
}

export default async function VerifyIndexPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Array.isArray(params.assetId) ? params.assetId[0] : params.assetId;
  const txParam = Array.isArray(params.tx) ? params.tx[0] : params.tx;
  let resolved: string | null = null;
  if (raw) {
    try {
      resolved = parseAssetId(raw);
    } catch {
      resolved = null;
    }
  }
  // The form is a real GET form so Enter still works before hydration. If the
  // browser submits natively, render the record instead of leaving the visitor
  // on /v?assetId=... with no result.
  if (resolved) redirect(`/v/${resolved}`);

  return (
    <main className="flex-1 bg-canvas text-foreground">
      <JsonLd />
      <PageHero
        tone="canvas"
        compact
        eyebrow="Public verification"
        title="Check the record yourself."
        subtitle="Q-Trust's claim is that a migration can be independently inspected. This is where that claim is tested — paste an asset ID and read the on-chain record without trusting this interface or anyone operating it."
      />

      <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 lg:px-12">
        {/* ASSET.LOOKUP instrument card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-canvas-raised shadow-sm">
          <div aria-hidden="true" className="h-0.5 w-full bg-qtrust-800" />
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-6 py-3 font-mono text-label font-semibold uppercase tracking-[0.18em] text-qtrust-800 sm:px-8">
            <span>ASSET.LOOKUP // 32-BYTE HEX</span>
            <span className="text-muted-foreground">READ-ONLY · NO WALLET</span>
          </div>
          <div className="p-6 sm:p-8">
            <VerifyForm />
            {raw && !resolved ? (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-warning-surface px-3 py-2 text-xs font-medium text-warning ring-1 ring-inset ring-warning-border"
              >
                That asset ID is not in the expected format. Use 0x followed by 64
                hexadecimal characters.
              </p>
            ) : null}
          </div>
        </div>

        <section aria-labelledby="tx-verify-heading" className="mt-10">
          <h2 id="tx-verify-heading" className="mb-3 text-lg font-semibold tracking-[-0.02em] text-foreground">
            Or inspect a Base Sepolia transaction hash directly
          </h2>
          <TxVerifier initialHash={typeof txParam === "string" ? txParam : ""} />
        </section>

        <dl className="mt-10 grid border-t border-border sm:grid-cols-3">
          {EXPLAINER.map((item, index) => (
            <div
              key={item.label}
              className={`py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 ${
                index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""
              }`}
            >
              <dt className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="mr-2 text-qtrust-800">{item.index}</span>
                {item.label}
              </dt>
              <dd className="mt-3 text-xs leading-6 text-muted-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="cli-heading" className="mt-12 border-t border-border pt-8">
          <h2 id="cli-heading" className="text-lg font-semibold tracking-[-0.02em] text-foreground">
            Prefer to verify outside the browser?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            The SDK resolves the same record straight from the chain, with no
            dependency on this deployment:
          </p>
          <CodeBlock
            label="Independent verification command"
            className="mt-4 overflow-x-auto rounded-xl border border-night-edge bg-night p-4 font-mono text-xs leading-6 text-night-ink"
          >
            <code>crypto-inspector verify 0x&lt;asset-id&gt;</code>
          </CodeBlock>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            <Link
              href="/scanner"
              className="inline-flex items-center gap-2 text-foreground underline decoration-border underline-offset-8 transition motion-reduce:transition-none hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              Start your own scan
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/passport"
              className="inline-flex items-center gap-2 text-muted-foreground underline decoration-border underline-offset-8 transition motion-reduce:transition-none hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              Quantum Readiness Passport
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pqc-lab"
              className="inline-flex items-center gap-2 text-muted-foreground underline decoration-border underline-offset-8 transition motion-reduce:transition-none hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              PQC verification lab
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/certify"
              className="inline-flex items-center gap-2 text-muted-foreground underline decoration-border underline-offset-8 transition motion-reduce:transition-none hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              Verify a certification bundle
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#workflow"
              className="inline-flex items-center gap-2 text-muted-foreground underline decoration-border underline-offset-8 transition motion-reduce:transition-none hover:text-foreground hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
            >
              How the protocol works
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
