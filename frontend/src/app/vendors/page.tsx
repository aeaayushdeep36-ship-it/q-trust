/**
 * Vendor portal — attestations for a vendor address, product support lookup.
 * Role-aware: shows onboarding for new vendors, portal for existing ones.
 *
 * Composed from the shared app primitives (`PageHero`, `Panel`,
 * `SectionHeading`, `StatusPill`, `EmptyState`) so it matches the org
 * dashboard rather than re-deriving its own card and chip markup.
 */
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useUserRole } from "@/hooks/use-user-role";
import {
  GateLoading,
  WalletGate,
  useGateTimeout,
  useMounted,
} from "@/components/wallet-gate";
import { AttestationForm } from "@/components/attestation-form";
import { OperatorAccessPanel } from "@/components/operator-access";
import { ShieldCheckIcon, XCircleIcon, ArrowRightIcon } from "@/app/icons";
import {
  fetchVendorAttestations,
  checkProductSupport,
  type VendorAttestationInfo,
} from "@/lib/api";
import { sanitizeUri } from "@/lib/sanitize-uri";
import { PageHero } from "@/components/ui/page-hero";
import {
  Panel,
  PanelBody,
  PanelTitle,
  SectionHeading,
} from "@/components/ui/panel";
import { StatusPill } from "@/components/ui/status-pill";
import { EmptyState } from "@/components/ui/state";

function SectionMarker({ label }: { label: string }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span
        className="h-px w-5 bg-qtrust-800/50"
        aria-hidden="true"
      />
      <span className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-qtrust-800">
        {label}
      </span>
    </div>
  );
}

function AttestationRow({ att }: { att: VendorAttestationInfo }) {
  const safeHref = sanitizeUri(att.evidence_uri);
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-4 transition-colors motion-reduce:transition-none hover:bg-canvas/60">
      <div className="min-w-0">
        <div className="truncate font-mono text-micro text-foreground">
          {att.attestation_id}
        </div>
        <div className="mt-1 text-micro text-muted-foreground">
          {att.product_id} · v{att.version} · {att.algorithm}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {att.revoked ? (
          <StatusPill
            tone="danger"
            icon={<XCircleIcon className="h-3.5 w-3.5" />}
          >
            revoked
          </StatusPill>
        ) : att.supported ? (
          <StatusPill
            tone="success"
            icon={<ShieldCheckIcon className="h-3.5 w-3.5" />}
          >
            supported
          </StatusPill>
        ) : (
          <StatusPill tone="neutral">unsupported</StatusPill>
        )}
        {safeHref ? (
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-micro font-medium text-qtrust-800 underline decoration-qtrust-800/30 underline-offset-4 transition motion-reduce:transition-none hover:text-qtrust-900 hover:decoration-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
          >
            evidence
          </a>
        ) : (
          <span
            className="text-micro text-muted-foreground"
            title="evidence URI failed scheme validation"
          >
            evidence unavailable
          </span>
        )}
      </div>
    </li>
  );
}

/** Labelled text field used by the product-support lookup. */
function QueryField({
  label,
  value,
  onChange,
  width,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  width: string;
}) {
  return (
    <label className="block">
      <PanelTitle as="h3" className="mb-1.5 block">
        {label}
      </PanelTitle>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`block rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground transition motion-reduce:transition-none focus:border-qtrust-800 focus:outline-none focus:ring-2 focus:ring-qtrust-800/25 ${width}`}
      />
    </label>
  );
}

function VendorsInner() {
  const { address, isConnecting, isReconnecting } = useAccount();
  const vendor = address ?? null;
  const loading = isConnecting || isReconnecting;
  const { isVendor, isLoading: roleLoading } = useUserRole();

  const [productId, setProductId] = useState("QTrust-PQC-Lib");
  const [version, setVersion] = useState("1.4.0");
  const [algorithm, setAlgorithm] = useState("ML-KEM-768");

  const attestations = useQuery({
    queryKey: ["vendor-attestations", vendor],
    queryFn: () => fetchVendorAttestations(vendor!),
    enabled: Boolean(vendor),
  });

  const support = useQuery({
    queryKey: ["product-support", productId, version, algorithm],
    queryFn: () => checkProductSupport(productId, version, algorithm),
    enabled: Boolean(productId && version && algorithm),
  });

  if (loading || roleLoading) {
    return <GateLoading />;
  }

  // Role-aware routing: show onboarding for non-vendors
  if (vendor && !isVendor) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center sm:px-8">
        <div className="rounded-2xl border border-border bg-canvas-raised p-8 shadow-sm">
          <p className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-qtrust-800">
            Vendor onboarding
          </p>
          <h1 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-foreground">
            Welcome to Q-Trust Vendor Portal
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Your wallet is connected, but you&rsquo;re not registered as a
            vendor yet.
          </p>
          <div className="mt-6 space-y-3">
            <Link
              href="/scanner"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-qtrust-800 px-5 py-2.5 text-sm font-semibold text-white transition motion-reduce:transition-none hover:bg-qtrust-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800 focus-visible:ring-offset-2"
            >
              Inventory your products
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-micro text-muted-foreground">
              Or visit the{" "}
              <Link
                href="/dashboard"
                className="font-medium text-qtrust-800 underline decoration-qtrust-800/30 underline-offset-4 transition motion-reduce:transition-none hover:text-qtrust-900 hover:decoration-qtrust-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-800"
              >
                org dashboard
              </Link>{" "}
              if you&rsquo;re an organization.
            </p>
          </div>
          <div className="mt-6 flex justify-center">
            <ConnectButton
              accountStatus="address"
              chainStatus="icon"
              showBalance={false}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHero
        tone="canvas"
        compact
        eyebrow="Vendor portal"
        title="Vendor portal"
        subtitle="Attestations issued by a vendor and product support lookups."
        actions={
          <ConnectButton
            accountStatus="address"
            chainStatus="icon"
            showBalance={false}
          />
        }
      />

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        {!loading && !vendor ? (
          <div className="mb-8 [&>div]:w-auto">
            <ConnectButton />
          </div>
        ) : null}

        {vendor ? (
          <>
            {/* Obsidian telemetry bar — dark tokens strictly scoped inside bg-night */}
            <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-night-edge bg-night px-4 py-3 text-night-ink shadow-sm">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-quantum-soft"
                  aria-hidden="true"
                />
                <span className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-quantum-soft">
                  REGISTRY.QUERY
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-label text-night-ink-soft">
                <span>
                  Issued:{" "}
                  <strong className="font-semibold text-night-ink tabular-nums">
                    {attestations.data?.attestations.length ?? 0}
                  </strong>
                </span>
                <span>
                  Lookup:{" "}
                  <strong className="font-semibold text-night-ink">
                    {productId || "—"}@{version || "—"}
                  </strong>
                </span>
                <span>
                  Algorithm:{" "}
                  <strong className="font-semibold text-quantum-soft">
                    {algorithm || "—"}
                  </strong>
                </span>
              </div>
            </div>

            <SectionMarker label="01 · ISSUED ATTESTATIONS" />
            <SectionHeading>
              Attestations ({attestations.data?.attestations.length ?? 0})
            </SectionHeading>
            <Panel className="mt-3 overflow-hidden">
              {attestations.isLoading ? (
                <div
                  className="animate-pulse motion-reduce:animate-none space-y-3 p-5"
                  aria-hidden="true"
                >
                  <div className="h-4 w-2/3 rounded bg-neutral-surface" />
                  <div className="h-4 w-1/2 rounded bg-neutral-surface" />
                </div>
              ) : attestations.data?.attestations.length ? (
                <ul className="divide-y divide-border">
                  {attestations.data.attestations.map((a) => (
                    <AttestationRow key={a.attestation_id} att={a} />
                  ))}
                </ul>
              ) : (
                <EmptyState
                  title="No attestations issued yet"
                  description={
                    <>
                      Publish a product attestation with the form below, or from
                      CI with{" "}
                      <code className="rounded bg-neutral-surface px-1 py-0.5 font-mono text-micro text-foreground">
                        crypto-inspector attest-product
                      </code>
                      .
                    </>
                  }
                />
              )}
            </Panel>

            <div className="mt-4">
              <OperatorAccessPanel />
            </div>

            <div className="mt-12">
              <SectionMarker label="02 · PUBLISH ATTESTATION" />
              <AttestationForm vendor={vendor} />
            </div>

            <div className="mt-12">
              <SectionMarker label="03 · PRODUCT SUPPORT LOOKUP" />
              <SectionHeading>Product support check</SectionHeading>
              <p className="mt-2 text-micro leading-6 text-muted-foreground">
                Ask whether a specific product version supports a post-quantum
                algorithm.
              </p>
              <Panel className="mt-3">
                <PanelBody>
                  <div className="flex flex-wrap items-end gap-4">
                    <QueryField
                      label="Product ID"
                      value={productId}
                      onChange={setProductId}
                      width="w-48"
                    />
                    <QueryField
                      label="Version"
                      value={version}
                      onChange={setVersion}
                      width="w-28"
                    />
                    <QueryField
                      label="Algorithm"
                      value={algorithm}
                      onChange={setAlgorithm}
                      width="w-40"
                    />

                    <div className="sm:ml-auto">
                      {support.isLoading ? (
                        <StatusPill tone="neutral">Checking…</StatusPill>
                      ) : support.data?.supported ? (
                        <StatusPill
                          tone="success"
                          icon={<ShieldCheckIcon className="h-4 w-4" />}
                        >
                          Supported
                        </StatusPill>
                      ) : (
                        <StatusPill
                          tone="neutral"
                          icon={<XCircleIcon className="h-4 w-4" />}
                        >
                          Not supported
                        </StatusPill>
                      )}
                    </div>
                  </div>
                </PanelBody>
              </Panel>
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}

export default function VendorsPage() {
  const mounted = useMounted();
  const { address, isConnecting, isReconnecting } = useAccount();
  const { isLoading: roleLoading } = useUserRole();

  const gatePending = !mounted || isConnecting || isReconnecting || roleLoading;
  const gateTimedOut = useGateTimeout(gatePending, 2500);

  if (gatePending && !gateTimedOut) {
    return (
      <main className="flex-1 bg-canvas text-foreground">
        <GateLoading />
      </main>
    );
  }

  // Gate only on wallet connection. A connected wallet with no vendor role
  // must reach VendorsInner's onboarding, not the "connect a wallet" gate —
  // otherwise a newly approved vendor can never open the portal to publish
  // their first attestation.
  if (!address) {
    return (
      <main className="flex-1 bg-canvas text-foreground">
        <WalletGate description="Connect a wallet to view your attestations and check product PQC support as a vendor." />
      </main>
    );
  }

  return (
    <main className="flex-1 bg-canvas text-foreground">
      <VendorsInner />
    </main>
  );
}
