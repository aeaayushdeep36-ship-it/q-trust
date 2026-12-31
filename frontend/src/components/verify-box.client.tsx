"use client";

/**
 * Dark (marketing-surface) Verify Instrument Console.
 *
 * Uses a real `<form>` wired to `useVerifyAsset` so implicit Enter submission,
 * accessible validation state (`aria-invalid`, `aria-describedby`), and error
 * clearing stay 100% consistent with `/v`.
 */
import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";
import { EXAMPLE_ASSET_ID, useVerifyAsset } from "@/hooks/use-verify-asset";
import { ArrowRightIcon, ShieldCheckIcon } from "@/app/icons";
import { CodeBlock } from "@/components/ui/code-block";

const HEX_ASSET_RE = /^0x[0-9a-fA-F]{64}$/;

export function VerifyBox() {
  const { error, pending, verify, clearError } = useVerifyAsset();
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const trimmed = value.trim();
  const isValidFormat = HEX_ASSET_RE.test(trimmed);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = new FormData(event.currentTarget).get("assetId");
    verify(typeof raw === "string" ? raw : value);
  };

  const handleExample = () => {
    setValue(EXAMPLE_ASSET_ID);
    clearError();
    inputRef.current?.focus();
  };

  return (
    <div className="rounded-xl border border-night-edge-strong bg-night-raised/70 p-5 backdrop-blur-md transition-colors duration-[var(--dur-micro)] ease-brand focus-within:border-quantum-soft/50 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-night-edge pb-3">
        <span className="font-mono text-xs tabular-nums slashed-zero text-night-ink-soft">
          Base Sepolia · Chain 84532
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-quantum-soft/30 bg-quantum-soft/10 px-2 py-0.5 text-xs font-medium text-quantum-soft">
          Live
        </span>
      </div>

      <div className="flex items-start gap-2.5">
        <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-quantum-soft" aria-hidden="true" />
        <div className="min-w-0">
          <h2 className="text-sm font-semibold leading-snug text-white">Verify an attestation</h2>
          <p className="mt-0.5 text-xs text-night-ink-soft">Public, wallet-free, checked on-chain.</p>
        </div>
      </div>

      <form action="/v" method="get" noValidate onSubmit={handleSubmit}>
        <div className="relative mt-5 flex items-center justify-between gap-2">
          <label htmlFor="verify-input" className="text-xs font-medium text-night-ink-soft">
            Asset ID <span className="font-normal text-night-ink-soft/80">(0x + 64 hex)</span>
          </label>
          <span className="font-mono text-label tabular-nums text-night-ink-soft">
            {isValidFormat ? (
              <span className="text-night-success">VALID · 32B</span>
            ) : trimmed.length > 0 ? (
              `${trimmed.length}/66`
            ) : (
              "0/66"
            )}
          </span>
        </div>

        <div className="relative mt-2 flex items-stretch gap-2">
          <input
            ref={inputRef}
            id="verify-input"
            name="assetId"
            value={value}
            placeholder={EXAMPLE_ASSET_ID || undefined}
            spellCheck={false}
            autoComplete="off"
            inputMode="text"
            aria-describedby={error ? "verify-error verify-help" : "verify-help"}
            aria-invalid={error ? true : undefined}
            onChange={(event) => {
              setValue(event.target.value);
              clearError();
            }}
            className="min-w-0 flex-1 rounded-xl border border-night-edge-strong bg-night/80 px-3.5 py-2.5 font-mono text-xs tabular-nums slashed-zero text-white placeholder:text-night-ink-soft transition duration-[var(--dur-micro)] ease-brand focus:border-quantum-soft focus:outline-none focus:ring-2 focus:ring-quantum-soft/20"
          />
          <button
            type="submit"
            disabled={pending}
            className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-quantum-soft px-4 py-2.5 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.98] disabled:active:scale-100 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:pointer-events-none disabled:opacity-60"
          >
            {pending ? "Opening…" : "Verify"}{" "}
            <ArrowRightIcon
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              aria-hidden="true"
            />
          </button>
        </div>

        <p id="verify-help" className="relative mt-2.5 text-micro leading-relaxed text-night-ink-soft">
          Paste a full asset ID
          {EXAMPLE_ASSET_ID ? (
            <>
              {" "}or{" "}
              <button
                type="button"
                onClick={handleExample}
                className="cursor-pointer text-night-ink-soft underline decoration-night-ink-faint underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                use the example
              </button>
            </>
          ) : null}
          . No wallet required.
        </p>

        {error ? (
          <p
            id="verify-error"
            role="alert"
            className="panel-in relative mt-3 rounded-lg bg-night-danger-surface/80 px-3 py-2 text-xs font-medium text-night-danger ring-1 ring-inset ring-night-danger/30"
          >
            {error}
          </p>
        ) : null}
      </form>

      <div className="relative mt-5 border-t border-night-edge pt-4">
        <div className="text-xs font-medium text-night-ink-soft">
          Verify independently
        </div>
        <CodeBlock
          label="Independent verification command"
          className="mt-2 overflow-x-auto rounded-xl border border-night-edge bg-night px-3 py-2.5 text-micro leading-relaxed text-night-ink-soft"
        >
          <code>
            {isValidFormat
              ? `qtrust verify ${trimmed.slice(0, 18)}…`
              : EXAMPLE_ASSET_ID
                ? `qtrust verify ${EXAMPLE_ASSET_ID.slice(0, 18)}…`
                : "qtrust verify <asset-id>"}
          </code>
        </CodeBlock>
        <Link
          href="/v"
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-quantum-soft transition hover:text-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
        >
          Learn about asset IDs <ArrowRightIcon className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
