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
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-night-raised/85 p-5 shadow-2xl ring-1 ring-inset ring-white/[0.08] backdrop-blur-xl sm:p-6">
      {/* Top 1px cyan specular bevel */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/65 to-transparent"
      />
      {/* 4 L-bracket corner reticles */}
      <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-quantum-soft/45" />
      <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-quantum-soft/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-quantum-soft/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-quantum-soft/45" />

      <div
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-quantum-soft/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Instrument telemetry header bar */}
      <div className="relative mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-mono text-label uppercase tracking-[0.18em] text-night-ink-soft">
          VERIFY.CONSOLE // BASE-84532
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-quantum-soft/30 bg-quantum-soft/10 px-2.5 py-0.5 font-mono text-label font-semibold uppercase tracking-wide text-quantum-soft">
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-quantum-soft motion-reduce:animate-none"
            aria-hidden="true"
          />
          Live
        </span>
      </div>

      <div className="relative flex items-start gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-quantum-soft/15 text-quantum-soft ring-1 ring-inset ring-quantum-soft/25"
          aria-hidden="true"
        >
          <ShieldCheckIcon className="h-4 w-4" />
        </span>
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
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-night/80 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-night-ink-soft transition focus:border-quantum-soft focus:outline-none focus:ring-2 focus:ring-quantum-soft/20"
          />
          <button
            type="submit"
            disabled={pending}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-quantum-soft px-4 py-2.5 text-sm font-semibold text-night transition hover:bg-quantum active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:pointer-events-none disabled:opacity-60"
          >
            {pending ? "Opening…" : "Verify"} <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
            className="relative mt-3 rounded-lg bg-night-danger-surface/80 px-3 py-2 text-xs font-medium text-night-danger ring-1 ring-inset ring-night-danger/30"
          >
            {error}
          </p>
        ) : null}
      </form>

      <div className="relative mt-5 border-t border-white/10 pt-4">
        <div className="font-mono text-label font-semibold uppercase tracking-[0.2em] text-night-ink-soft">
          Verify independently
        </div>
        <CodeBlock
          label="Independent verification command"
          className="mt-2 overflow-x-auto rounded-xl border border-white/10 bg-night/70 px-3 py-2.5 text-micro leading-relaxed text-night-ink-soft"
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
