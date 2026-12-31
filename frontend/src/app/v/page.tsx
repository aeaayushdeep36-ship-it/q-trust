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
import { SuiteSubnav } from "@/components/ui/suite-subnav";
import { VerifyForm } from "@/components/verify-form.client";
import { TxVerifier } from "@/components/tx-verifier.client";
import { CHAIN, parseAssetId } from "@/lib/config";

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
        tone="night"
        surface="dots"
        compact
        title="Check the record yourself"
        subtitle="Paste an asset ID and read the on-chain record directly without trusting this interface or anyone operating it."
        badges={[
          { label: `${CHAIN.name} / ${CHAIN.id}`, tone: "quantum" },
          { label: "Read-only · No wallet", tone: "neutral" },
        ]}
        aside={
          <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-canvas-raised text-foreground shadow-[var(--shadow-popover-night)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-edge bg-night-raised px-5 py-3 text-xs text-night-ink-soft">
              <span className="font-medium text-night-ink">Asset lookup (32-byte hex)</span>
              <span className="font-mono text-label tabular-nums slashed-zero text-quantum-soft">
                0x + 64 hex
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <VerifyForm />
              {raw && !resolved ? (
                <p
                  role="alert"
                  className="panel-in mt-4 rounded-lg bg-warning-surface px-3 py-2 text-xs font-medium text-warning ring-1 ring-inset ring-warning-border"
                >
                  That asset ID is not in the expected format. Use 0x followed by 64
                  hexadecimal characters.
                </p>
              ) : null}
            </div>
          </div>
        }
      />

      <SuiteSubnav current="/v" />

      <div className="mx-auto max-w-[86rem] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-start">
          <section aria-labelledby="tx-verify-heading">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="tx-verify-heading" className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                Inspect a Base Sepolia transaction hash directly
              </h2>
              <span className="font-mono text-label tabular-nums slashed-zero text-muted-foreground">
                Direct RPC receipt check
              </span>
            </div>
            <TxVerifier initialHash={typeof txParam === "string" ? txParam : ""} />
          </section>

          <aside className="space-y-6">
            <section
              aria-labelledby="explainer-heading"
              className="rounded-xl border border-border bg-canvas-raised p-5 sm:p-6"
            >
              <h2 id="explainer-heading" className="text-sm font-semibold text-foreground">
                How asset verification works
              </h2>
              <dl className="mt-4 divide-y divide-border">
                {EXPLAINER.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <dt className="flex items-baseline gap-2 text-xs font-semibold text-foreground">
                      <span className="font-mono text-label tabular-nums text-qtrust-700">
                        {item.index}
                      </span>
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-xs leading-6 text-muted-foreground">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section
              aria-labelledby="cli-heading"
              className="rounded-xl border border-night-edge bg-night p-5 text-night-ink sm:p-6"
            >
              <h2 id="cli-heading" className="text-sm font-semibold text-night-ink">
                Prefer to verify outside the browser?
              </h2>
              <p className="mt-2 text-xs leading-6 text-night-ink-soft">
                The SDK resolves the same record straight from the chain, with no
                dependency on this deployment:
              </p>
              <CodeBlock
                label="Independent verification command"
                className="mt-3 overflow-x-auto rounded-lg border border-night-edge bg-night-raised p-3.5 font-mono text-xs leading-6 text-night-ink"
              >
                <code>crypto-inspector verify 0x&lt;asset-id&gt;</code>
              </CodeBlock>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-night-edge pt-4 text-xs font-semibold">
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-1.5 text-quantum-soft underline decoration-quantum-soft/40 underline-offset-4 transition duration-[var(--dur-micro)] ease-brand hover:text-quantum hover:decoration-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Start your own scan
                  <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {[
                  { href: "/passport", label: "Passport" },
                  { href: "/pqc-lab", label: "PQC lab" },
                  { href: "/certify", label: "Certify bundle" },
                  { href: "/#workflow", label: "Protocol" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 text-night-ink-soft underline decoration-night-edge underline-offset-4 transition duration-[var(--dur-micro)] ease-brand hover:text-night-ink hover:decoration-night-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
