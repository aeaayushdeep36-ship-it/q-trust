"use client";

import { useState } from "react";
import { verifyTxHash, type TransactionVerificationResult } from "@/lib/api";
import { sanitizeUri } from "@/lib/sanitize-uri";
import { StatusPill } from "@/components/ui/status-pill";
import { ArrowTopRightOnSquareIcon } from "@/app/icons";

const TX_HASH_RE = /^0x[0-9a-fA-F]{64}$/;

export function TxVerifier({ initialHash = "" }: { initialHash?: string }) {
  const [txHash, setTxHash] = useState(initialHash);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TransactionVerificationResult | null>(null);
  const [error, setError] = useState("");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const trimmed = txHash.trim();
  const isValidFormat = TX_HASH_RE.test(trimmed);
  const safeExplorerUrl = sanitizeUri(result?.explorer_url);

  async function inspect(hashToCheck = txHash) {
    const cleaned = hashToCheck.trim();
    setError("");
    setResult(null);
    if (!TX_HASH_RE.test(cleaned)) {
      setError("Enter a valid transaction hash (0x followed by 64 hex characters).");
      return;
    }
    setLoading(true);
    try {
      const res = await verifyTxHash(cleaned);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaction could not be verified on-chain.");
    } finally {
      setLoading(false);
    }
  }

  async function copyEventArgs(args: Record<string, unknown>, idx: number) {
    try {
      await navigator.clipboard.writeText(JSON.stringify(args, null, 2));
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // Clipboard unavailable.
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-control-light)]">
      {/* Dark RPC Inspector bar */}
      <div
        data-surface="night"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-night-edge bg-night px-5 py-3 text-xs text-night-ink"
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-quantum" aria-hidden="true" />
          <span className="font-mono text-label font-semibold uppercase tracking-[0.16em] text-quantum-soft">
            RPC Inspector · Base Sepolia (84532)
          </span>
        </div>
        <span
          className={`font-mono text-label tabular-nums slashed-zero ${
            isValidFormat ? "text-night-success" : "text-night-ink-soft"
          }`}
        >
          {trimmed.length}/66 hex {isValidFormat ? "· valid" : ""}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void inspect();
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="tx-hash-input" className="block text-sm font-medium text-foreground">
              Base Sepolia Transaction Hash
              <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">0x + 64 hex</span>
            </label>
            {trimmed ? (
              <button
                type="button"
                onClick={() => {
                  setTxHash("");
                  setError("");
                  setResult(null);
                }}
                className="cursor-pointer font-mono text-label text-muted-foreground transition-colors hover:text-foreground"
              >
                Clear
              </button>
            ) : null}
          </div>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <input
              id="tx-hash-input"
              type="text"
              value={txHash}
              onChange={(e) => {
                setTxHash(e.target.value);
                setError("");
              }}
              placeholder="0x..."
              spellCheck={false}
              autoComplete="off"
              className="min-w-0 flex-1 rounded-xl border border-night-edge-strong bg-night px-3.5 py-3 font-mono text-xs tabular-nums slashed-zero text-night-ink placeholder:text-night-ink-faint transition focus:border-quantum focus:outline-none focus:ring-2 focus:ring-quantum/30"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl bg-qtrust-600 px-5 py-3 text-sm font-semibold text-white transition duration-[var(--dur-micro)] ease-brand hover:bg-qtrust-700 active:scale-[0.985] disabled:opacity-60 disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 focus-visible:ring-offset-2"
            >
              {loading ? "Inspecting RPC…" : "Verify Tx Hash"}
            </button>
          </div>
        </form>

        {error ? (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-danger-border bg-danger-surface px-3.5 py-2.5 text-xs font-medium text-danger"
          >
            {error}
          </p>
        ) : null}

        {result ? (
          <div className="panel-in mt-5 overflow-hidden rounded-xl border border-border bg-canvas text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-3">
              <div className="flex items-center gap-2">
                <StatusPill tone={result.status === "success" ? "success" : "danger"}>
                  {result.status.toUpperCase()}
                </StatusPill>
                <span className="font-mono font-semibold tabular-nums slashed-zero text-foreground">
                  Block #{result.block_number ?? "—"} · {result.chain_name}
                </span>
              </div>
              {safeExplorerUrl ? (
                <a
                  href={safeExplorerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-qtrust-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600"
                >
                  BaseScan receipt <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
            <div className="space-y-4 p-4">
              <dl className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-card px-3 py-2.5">
                  <dt className="font-mono text-label uppercase tracking-[0.14em] text-muted-foreground">
                    Matched contract
                  </dt>
                  <dd className="mt-1 font-mono font-semibold text-foreground">
                    {result.matched_contract ?? "External / Unknown"}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-card px-3 py-2.5">
                  <dt className="font-mono text-label uppercase tracking-[0.14em] text-muted-foreground">
                    Timestamp
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums slashed-zero text-foreground">
                    {result.timestamp ? new Date(result.timestamp * 1000).toISOString() : "—"}
                  </dd>
                </div>
              </dl>
              {result.decoded_events.length > 0 ? (
                <div className="space-y-2 border-t border-border pt-3">
                  <p className="font-mono text-label font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Decoded events ({result.decoded_events.length})
                  </p>
                  {result.decoded_events.map((ev, idx) => (
                    <div
                      key={`${ev.address}-${idx}`}
                      data-surface="night"
                      className="overflow-hidden rounded-xl border border-night-edge bg-night text-night-ink"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-night-edge bg-night-raised px-3.5 py-2">
                        <p className="font-mono text-xs font-semibold text-quantum-soft">
                          {ev.contract ?? "Contract"} · {ev.event_name ?? "Raw log"}
                        </p>
                        {Object.keys(ev.args).length > 0 ? (
                          <button
                            type="button"
                            onClick={() => void copyEventArgs(ev.args, idx)}
                            className="cursor-pointer font-mono text-label text-night-ink-soft transition-colors hover:text-quantum-soft"
                          >
                            {copiedIdx === idx ? "Copied" : "Copy JSON"}
                          </button>
                        ) : null}
                      </div>
                      {Object.keys(ev.args).length > 0 ? (
                        <pre
                          tabIndex={0}
                          className="scrollbar-thin overflow-x-auto p-3.5 font-mono text-micro leading-5 text-night-ink"
                        >
                          {JSON.stringify(ev.args, null, 2)}
                        </pre>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
