import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/app/icons";
import {
  CertificationVerifier,
  type CertificationPolicySummary,
  type PlatformIssuerIdentity,
} from "@/components/certification-verifier.client";
import { CodeBlock } from "@/components/ui/code-block";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/panel";
import { apiGetJson } from "@/lib/api";

export const metadata: Metadata = {
  title: "Verify a certification bundle",
  description:
    "Check a Q-Trust certification bundle offline: canonical digest, evidence Merkle root, Ed25519 issuer signature and validity window — then optionally re-anchor it to Base.",
  alternates: { canonical: "/certify" },
};

// Admission policies are read at request time. A build-time fetch would bake a
// failed lookup into the page whenever the backend was not running during the
// build, and a stale policy list is worse than an omitted one.
export const dynamic = "force-dynamic";

interface PoliciesResponse {
  policies: CertificationPolicySummary[];
  schema: string;
}

const WHAT_IS_CHECKED = [
  "The bundle hashes to the digest the issuer signed — change one byte of evidence and the digest check fails.",
  "Every evidence record hashes to its Merkle leaf, and the leaves rebuild the published root — a record cannot be swapped or silently dropped.",
  "The Ed25519 proof verifies against the issuer key named inside the bundle.",
  "The validity window contains the current instant; expired bundles fail closed.",
];

const WHAT_IS_NOT_PROVEN =
  "No offline check proves who signed. A bundle self-consistently signed by any key " +
  "passes — which is why the pinned issuer DID exists. Pin the issuer you expect, or " +
  "this deployment's key, before treating a verdict as an admission decision.";

export default async function CertifyPage() {
  let policies: CertificationPolicySummary[] = [];
  let platformIssuer: PlatformIssuerIdentity | null = null;
  try {
    const body = await apiGetJson<PoliciesResponse>("/v1/certify/policies", {
      cache: "no-store",
      // The list is a convenience; a slow/unreachable backend must not hold the
      // page open. Verification itself is unaffected.
      signal: AbortSignal.timeout(3_000),
    });
    if (Array.isArray(body?.policies)) policies = body.policies;
  } catch {
    // The verifier itself does not depend on this list; render without it.
  }

  try {
    const identity = await apiGetJson<PlatformIssuerIdentity>("/v1/certify/issuer", {
      cache: "no-store",
      signal: AbortSignal.timeout(3_000),
    });
    // Public key material only, and only used to prefill a pin the visitor can
    // ignore — so validate the shape rather than trusting the type parameter.
    if (
      typeof identity?.issuer === "string" &&
      identity.issuer.startsWith("did:") &&
      typeof identity.key_fingerprint === "string"
    ) {
      platformIssuer = identity;
    }
  } catch {
    // No pin suggestion; the field still accepts a DID typed in by hand.
  }

  return (
    <main className="flex-1 bg-canvas text-foreground">
      <PageHero
        tone="canvas"
        compact
        eyebrow="Q-Trust certification"
        title="Verify a certification bundle."
        subtitle="A certification bundle is a signed snapshot of an organisation's assurance state: the evidence that existed at a block, committed to a Merkle root, under a policy verdict and a validity window. The checks below run with no account and no network access."
      >
        <p className="mt-4 text-xs text-muted-foreground">
          Looking for an on-chain attestation instead?{" "}
          <Link
            href="/v"
            className="inline-flex items-center gap-1 font-medium text-qtrust-800 underline decoration-qtrust-800/60 underline-offset-4 transition hover:text-qtrust-900 hover:decoration-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none"
          >
            Verify by asset ID
            <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </p>
      </PageHero>

      <div className="mx-auto max-w-[86rem] px-5 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          <section
            aria-labelledby="verifier-heading"
            className="rounded-2xl border border-border bg-canvas-raised p-6"
          >
            <SectionHeading as="h2" id="verifier-heading" className="mb-4 text-qtrust-800">
              01 · CHECK A BUNDLE
            </SectionHeading>
            <CertificationVerifier platformIssuer={platformIssuer} />
          </section>

          <aside className="space-y-6">
            <section
              aria-labelledby="what-is-checked"
              className="rounded-2xl border border-border bg-canvas-raised p-5"
            >
              <SectionHeading id="what-is-checked" className="text-qtrust-800">
                02 · WHAT THE CHECKS PROVE
              </SectionHeading>
              <ul className="mt-3 space-y-3">
                {WHAT_IS_CHECKED.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-qtrust-800/40 pl-3 text-micro leading-5 text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="not-proven"
              className="rounded-2xl border border-warning-border bg-canvas-raised p-5"
            >
              <SectionHeading id="not-proven" className="text-qtrust-800">
                03 · WHAT THEY DO NOT PROVE
              </SectionHeading>
              <p className="mt-3 border-l-2 border-warning-border pl-3 text-micro leading-5 text-muted-foreground">
                {WHAT_IS_NOT_PROVEN}
              </p>
            </section>

            <section
              aria-labelledby="policies-heading"
              className="rounded-2xl border border-border bg-canvas-raised p-5"
            >
              <SectionHeading id="policies-heading" className="text-qtrust-800">
                04 · ADMISSION POLICIES
              </SectionHeading>
              {policies.length > 0 ? (
                <dl className="mt-3 space-y-4">
                  {policies.map((policy) => (
                    <div key={policy.id}>
                      <dt className="font-mono text-micro font-semibold text-foreground">
                        {policy.id}
                      </dt>
                      <dd className="mt-1 text-micro leading-5 text-muted-foreground">
                        {policy.description} Maximum validity {policy.max_validity_days} days.
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-micro leading-5 text-muted-foreground">
                  The policy list is not reachable right now. It does not affect
                  verification: the policy a bundle was issued under travels
                  inside the bundle.
                </p>
              )}
            </section>

            <section
              aria-labelledby="cli-heading"
              className="rounded-2xl border border-border bg-canvas-raised p-5"
            >
              <SectionHeading id="cli-heading" className="text-qtrust-800">
                05 · OFFLINE PYTHON SDK
              </SectionHeading>
              <p className="mt-3 text-micro leading-5 text-muted-foreground">
                The bundle is verifiable by anyone with the schema and the issuer
                key — the Python SDK ships that verifier, and the signature does
                not depend on Q-Trust infrastructure staying online.
              </p>
              <CodeBlock
                label="Offline Python SDK bundle verification example"
                className="mt-3 overflow-x-auto rounded-xl border border-night-edge bg-night p-4 font-mono text-micro leading-5 text-night-ink"
              >
                <code>{`from qtrust import verify_bundle_file

result = verify_bundle_file("bundle.json")
assert result.valid`}</code>
              </CodeBlock>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
