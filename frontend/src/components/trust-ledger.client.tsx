"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchEvidenceLedger,
  fetchTrustLedger,
  type EvidenceLedgerEntry,
  type TrustLedgerSnapshot,
} from "@/lib/api";
import { CHAIN } from "@/lib/config";
import demoRecords from "@/lib/demo-records.json";
import {
  Panel,
  PanelActions,
  PanelBody,
  PanelDescription,
  PanelHeader,
  PanelHeading,
  PanelTitle,
  SectionHeading,
} from "@/components/ui/panel";

import { StatusPill } from "@/components/ui/status-pill";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRightIcon, ArrowTopRightOnSquareIcon, ShieldCheckIcon, XCircleIcon } from "@/app/icons";

const BASE_SEPOLIA_FALLBACK_CONTRACTS = [
  { name: "assetRegistry", address: "0x98727508C2ca1dba85DbB10A1b1DBAc255c232BC", configured: true },
  { name: "vendorRegistry", address: "0xd8Bb8E02B2680A8C7D3b4788c038b6c727BD5607", configured: true },
  { name: "migrationRegistry", address: "0xe5c71e228d49752434dA9D8Ec8F078d1bA45287D", configured: true },
  { name: "auditRegistry", address: "0xDA8CFE63e53400ad6146A04C1dfBBfb1Dc17EA82", configured: true },
  { name: "revocationAnchor", address: "0x2bb1F82E36554e22C3772e0f7a4E68d9ea16974f", configured: true },
  { name: "policyCommitment", address: "0xde9cBe5A3bC07A87F8BD0C0759CdbF53185C3187", configured: true },
  { name: "schemaRegistry", address: "0x6d8d2B0018e4Df6599c9E39dE539D1CA6A908850", configured: true },
  { name: "trustAnchorRegistry", address: "0xF89B94cC31725CF004Bbad8faA0cE64F58e7e15d", configured: true },
];

export function TrustLedgerView() {
  const [snapshot, setSnapshot] = useState<TrustLedgerSnapshot | null>(null);
  const [entries, setEntries] = useState<EvidenceLedgerEntry[]>([]);
  const [chainValid, setChainValid] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [offlineFallback, setOfflineFallback] = useState(false);
  const [registryFilter, setRegistryFilter] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const loadLedger = useCallback(async (showSpinner: boolean) => {
    if (showSpinner) setLoading(true);
    try {
      const [ledger, chain] = await Promise.all([
        fetchTrustLedger(),
        fetchEvidenceLedger(25),
      ]);
      setSnapshot(ledger);
      setEntries(chain.entries);
      setChainValid(chain.valid);
      setOfflineFallback(false);
    } catch {
      setOfflineFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([fetchTrustLedger(), fetchEvidenceLedger(25)])
      .then(([ledger, chain]) => {
        if (!active) return;
        setSnapshot(ledger);
        setEntries(chain.entries);
        setChainValid(chain.valid);
        setOfflineFallback(false);
      })
      .catch(() => {
        if (!active) return;
        setOfflineFallback(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard unavailable.
    }
  }

  const explorerUrl =
    snapshot?.chain.explorer_url ??
    CHAIN.blockExplorers?.default?.url ??
    "https://sepolia.basescan.org";
  const registries = useMemo(
    () => snapshot?.contracts.registries ?? BASE_SEPOLIA_FALLBACK_CONTRACTS,
    [snapshot],
  );
  const filteredRegistries = useMemo(() => {
    const q = registryFilter.trim().toLowerCase();
    if (!q) return registries;
    return registries.filter(
      (reg) =>
        reg.name.toLowerCase().includes(q) || reg.address.toLowerCase().includes(q),
    );
  }, [registries, registryFilter]);
  const seeded = demoRecords.records.filter((r) => r.assetId);

  return (
    <div className="space-y-8">
      {offlineFallback ? (
        <div
          role="status"
          className="rounded-xl border border-warning-border bg-warning-surface px-4 py-3 text-xs text-warning"
        >
          Live backend API is currently offline. Showing committed Base Sepolia deployment metadata and seeded on-chain records.
        </div>
      ) : null}

      {/* Unified dark instrument telemetry strip */}
      <section
        aria-label="Trust ledger telemetry"
        data-surface="night"
        className="overflow-hidden rounded-2xl border border-night-edge-strong bg-night text-night-ink shadow-[var(--shadow-header-night)]"
      >
        <div className="grid divide-y divide-night-edge sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
                Protocol contracts
              </span>
              <span className="font-mono text-label tabular-nums text-quantum-soft">01</span>
            </div>
            <p className="mt-2 font-display text-3xl font-semibold tabular-nums text-white">
              {snapshot?.contracts.total_protocol_contracts ?? 11}
            </p>
            <p className="mt-1 text-xs text-night-ink-soft">
              UUPS registries · 7-day timelock governance
            </p>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
                Evidence chain
              </span>
              <span className="font-mono text-label tabular-nums text-quantum-soft">02</span>
            </div>
            {loading ? (
              <Skeleton className="mt-2 h-8 w-28 bg-night-elevated" />
            ) : (
              <>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="font-display text-3xl font-semibold tabular-nums text-white">
                    {snapshot?.evidence_chain.length ?? entries.length}
                  </span>
                  {chainValid === true ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-night-success/30 bg-night-success-surface px-2 py-0.5 font-mono text-label font-medium text-night-success">
                      <ShieldCheckIcon className="h-3 w-3" aria-hidden="true" />
                      intact
                    </span>
                  ) : chainValid === false ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-night-danger/30 bg-night-danger-surface px-2 py-0.5 font-mono text-label font-medium text-night-danger">
                      <XCircleIcon className="h-3 w-3" aria-hidden="true" />
                      tampered
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-night-edge-strong bg-night-raised px-2 py-0.5 font-mono text-label text-night-ink-soft">
                      offline
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-night-ink-soft">
                  SHA-256 hash-linked entries ({snapshot?.evidence_chain.mode ?? "jsonl"})
                </p>
              </>
            )}
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
                Recorded scans
              </span>
              <span className="font-mono text-label tabular-nums text-quantum-soft">03</span>
            </div>
            {loading ? (
              <Skeleton className="mt-2 h-8 w-24 bg-night-elevated" />
            ) : (
              <>
                <p className="mt-2 font-display text-3xl font-semibold tabular-nums text-white">
                  {snapshot?.scan_stats.totalScans ?? 0}
                </p>
                <p className="mt-1 text-xs text-night-ink-soft">
                  {snapshot?.scan_stats.totalFindings ?? 0} findings hashed · target paths never stored
                </p>
              </>
            )}
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-label uppercase tracking-[0.16em] text-night-ink-soft">
                Open corpus &amp; detector
              </span>
              <span className="font-mono text-label tabular-nums text-quantum-soft">04</span>
            </div>
            <p className="mt-2 font-display text-3xl font-semibold tabular-nums text-quantum-soft">
              0.9205
            </p>
            <p className="mt-1 text-xs text-night-ink-soft">
              Clean held-out F1 (v4) · 0% repo leakage · 17,171 files
            </p>
          </div>
        </div>
      </section>

      {/* Live seeded on-chain records */}
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle as="h2">Live on-chain verification records</PanelTitle>
            <PanelDescription>
              Anchored on Base Sepolia (chain 84532). Click any record to inspect its provenance graph and verify without a wallet.
            </PanelDescription>
          </PanelHeading>
          <PanelActions>
            <Link
              href="/v"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-qtrust-600 hover:text-qtrust-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
            >
              Look up any Asset ID <ArrowRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </PanelActions>
        </PanelHeader>
        <PanelBody>
          <div className="grid gap-3 md:grid-cols-3">
            {seeded.map((rec) => (
              <Link
                key={rec.assetId}
                href={`/v/${rec.assetId}`}
                className="group rounded-xl border border-border bg-canvas p-4 transition-colors duration-[var(--dur-micro)] ease-brand hover:border-qtrust-600 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground group-hover:text-qtrust-600">
                    {rec.label}
                  </span>
                  <StatusPill tone={rec.findings === 0 ? "success" : "warning"}>
                    {rec.findings} findings
                  </StatusPill>
                </div>
                <p className="mt-2.5 truncate rounded-md border border-border bg-card px-2 py-1 font-mono text-micro tabular-nums slashed-zero text-muted-foreground">
                  {rec.assetId}
                </p>
              </Link>
            ))}
          </div>
        </PanelBody>
      </Panel>

      {/* Evidence Hash Chain Timeline */}
      <Panel>
        <PanelHeader>
          <PanelHeading>
            <PanelTitle as="h2">06 / Cryptographic Evidence Hash Chain</PanelTitle>
            <PanelDescription>
              Every scan attested through /scanner appends an immutable entry linking its SHA-256 payload digest to the previous entry.
            </PanelDescription>
          </PanelHeading>
          <PanelActions>
            <button
              type="button"
              onClick={() => void loadLedger(true)}
              className="cursor-pointer rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-qtrust-600"
            >
              Refresh chain
            </button>
            <Link
              href="/scanner"
              className="rounded-lg bg-qtrust-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-qtrust-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
            >
              Append new scan
            </Link>
          </PanelActions>
        </PanelHeader>
        <PanelBody>
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border px-5 py-8 text-center">
              <p className="text-sm font-medium text-foreground">No evidence chain entries in this store yet</p>
              <p className="mx-auto mt-1 max-w-md text-micro text-muted-foreground">
                Run a scan in the{" "}
                <Link href="/scanner" className="font-medium text-qtrust-600 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600">
                  PQC Scanner
                </Link>{" "}
                and click &ldquo;Create evidence record&rdquo; on the Evidence tab to mint block #0 of the hash chain.
              </p>
            </div>
          ) : (
            <ol
              className="relative space-y-3 pl-5 before:absolute before:bottom-3 before:left-1.5 before:top-3 before:w-[1.5px] before:bg-border"
              aria-label="Evidence hash chain timeline"
            >
              {entries.map((entry) => {
                const hashKey = `hash-${entry.chainIndex}`;
                return (
                  <li
                    key={`${entry.chainIndex}-${entry.integrityHash}`}
                    className="group relative rounded-xl border border-border bg-canvas p-4 transition-colors duration-[var(--dur-micro)] ease-brand hover:border-qtrust-600 focus-within:border-qtrust-600"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.125rem] top-5 h-2.5 w-2.5 rounded-full border-2 border-qtrust-600 bg-canvas-raised transition-colors duration-[var(--dur-micro)] group-hover:bg-qtrust-600 group-focus-within:bg-qtrust-600"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <StatusPill tone="accent">#{entry.chainIndex}</StatusPill>
                        <span className="font-mono text-xs font-semibold tabular-nums slashed-zero text-foreground">
                          {String(entry.data?.scanTarget ?? "scan")}
                        </span>
                      </div>
                      <span className="font-mono text-micro tabular-nums text-muted-foreground">
                        {entry.data?.timestamp ? new Date(String(entry.data.timestamp)).toLocaleString() : "—"}
                      </span>
                    </div>
                    <dl className="mt-3 grid gap-2 font-mono text-micro tabular-nums slashed-zero sm:grid-cols-2">
                      <div
                        data-surface="night"
                        className="flex items-center justify-between gap-2 rounded-lg border border-night-edge bg-night px-2.5 py-1.5 text-night-ink"
                      >
                        <div className="min-w-0 truncate">
                          <dt className="inline text-night-ink-soft">Hash: </dt>
                          <dd className="inline text-quantum-soft">{entry.integrityHash}</dd>
                        </div>
                        <button
                          type="button"
                          onClick={() => void copyValue(hashKey, entry.integrityHash)}
                          className="shrink-0 cursor-pointer font-mono text-label text-night-ink-soft transition-colors hover:text-quantum-soft"
                        >
                          {copiedKey === hashKey ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <div className="truncate rounded-lg border border-border bg-card px-2.5 py-1.5 text-muted-foreground">
                        <dt className="inline text-muted-foreground">Prev: </dt>
                        <dd className="inline text-foreground">{entry.previousHash}</dd>
                      </div>
                    </dl>
                  </li>
                );
              })}
            </ol>
          )}
        </PanelBody>
      </Panel>

      {/* Deployed Registries + Issuer Key History */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle as="h2">07 / On-chain registry matrix</PanelTitle>
              <PanelDescription>
                App-wired UUPS proxies on Base Sepolia. Inspect source and verified bytecode on BaseScan.
              </PanelDescription>
            </PanelHeading>
            <PanelActions>
              <input
                type="search"
                value={registryFilter}
                onChange={(e) => setRegistryFilter(e.target.value)}
                placeholder="Filter registry…"
                aria-label="Filter on-chain registries"
                className="w-36 rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-micro text-foreground placeholder:text-muted-foreground focus:border-qtrust-600 focus:outline-none focus:ring-2 focus:ring-qtrust-600/25"
              />
            </PanelActions>
          </PanelHeader>
          <PanelBody className="p-0">
            <ul className="divide-y divide-border">
              {filteredRegistries.length === 0 ? (
                <li className="px-5 py-6 text-center text-xs text-muted-foreground">
                  No registries match “{registryFilter.trim()}”.
                </li>
              ) : (
                filteredRegistries.map((reg) => {
                  const addrKey = `reg-${reg.name}`;
                  return (
                    <li
                      key={reg.name}
                      className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs transition-colors hover:bg-canvas/70"
                    >
                      <span className="font-mono font-medium text-foreground">{reg.name}</span>
                      <div className="flex items-center gap-2">
                        <StatusPill tone={reg.configured ? "success" : "neutral"}>
                          {reg.configured ? "active" : "unconfigured"}
                        </StatusPill>
                        {reg.configured ? (
                          <>
                            <button
                              type="button"
                              onClick={() => void copyValue(addrKey, reg.address)}
                              className="cursor-pointer rounded border border-border bg-card px-1.5 py-0.5 font-mono text-label text-muted-foreground transition-colors hover:border-qtrust-600 hover:text-qtrust-600"
                            >
                              {copiedKey === addrKey ? "Copied" : "Copy"}
                            </button>
                            <a
                              href={`${explorerUrl}/address/${encodeURIComponent(reg.address)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-micro tabular-nums slashed-zero text-qtrust-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
                            >
                              {reg.address.slice(0, 8)}…{reg.address.slice(-6)}
                              <ArrowTopRightOnSquareIcon className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </>
                        ) : null}
                      </div>
                    </li>
                  );
                })
              )}
            </ul>
          </PanelBody>
        </Panel>

        <Panel>
          <PanelHeader>
            <PanelHeading>
              <PanelTitle as="h2">08 / Issuer DID &amp; key rotation history</PanelTitle>
              <PanelDescription>
                Public Ed25519 identity used to sign qtrust.certification.v1 bundles. Pin before verifying.
              </PanelDescription>
            </PanelHeading>
            <PanelActions>
              <Link
                href="/certify"
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-qtrust-600 hover:text-qtrust-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
              >
                Verify a bundle
              </Link>
            </PanelActions>
          </PanelHeader>
          <PanelBody>
            {snapshot?.issuer ? (
              <div className="space-y-4">
                <div
                  data-surface="night"
                  className="rounded-xl border border-night-edge-strong bg-night p-4 text-night-ink"
                >
                  <SectionHeading as="h3" className="text-quantum-soft">
                    Active issuer
                  </SectionHeading>
                  <p className="mt-2 break-all font-mono text-xs tabular-nums slashed-zero text-white">
                    {snapshot.issuer.issuer}
                  </p>
                  <p className="mt-1 break-all font-mono text-micro tabular-nums slashed-zero text-night-ink-soft">
                    Fingerprint: {snapshot.issuer.key_fingerprint}
                  </p>
                </div>
                {snapshot.issuer.key_history && snapshot.issuer.key_history.length > 0 ? (
                  <ul className="space-y-2">
                    {snapshot.issuer.key_history.map((k) => (
                      <li
                        key={`${k.issuer}-${k.valid_from}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-canvas-raised px-3 py-2 text-micro"
                      >
                        <span className="truncate font-mono tabular-nums slashed-zero text-foreground">
                          {k.issuer}
                        </span>
                        <StatusPill
                          tone={
                            k.status === "active"
                              ? "success"
                              : k.status === "compromised"
                                ? "danger"
                                : "neutral"
                          }
                        >
                          {k.status}
                        </StatusPill>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Issuer identity unavailable while offline — pass a pinned DID directly on{" "}
                <Link href="/certify" className="font-medium text-qtrust-600 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600">
                  /certify
                </Link>
                .
              </p>
            )}
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}
