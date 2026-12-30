"use client";

/**
 * Dark (marketing-surface) variant of the asset lookup.
 *
 * Converted from a click handler + `onKeyDown` to a real `<form>`: implicit
 * submission, Enter-to-submit and the accessible name/role of a submit control
 * are then the browser's job rather than something reimplemented by hand. The
 * validation rule and error copy now come from `useVerifyAsset`, so this box
 * and the `/v` form cannot disagree about what a valid asset ID is.
 */
import Link from "next/link";
import { EXAMPLE_ASSET_ID, useVerifyAsset } from "@/hooks/use-verify-asset";
import { ArrowRightIcon, ShieldCheckIcon } from "@/app/icons";
import { CodeBlock } from "@/components/ui/code-block";

export function VerifyBox() {
  const { error, pending, verify, clearError } = useVerifyAsset();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-night-raised/75 p-5 shadow-2xl ring-1 ring-inset ring-white/[0.08] backdrop-blur-xl sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-quantum-soft/15 blur-3xl" aria-hidden="true" />
      <div className="relative flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-qtrust-300/15 text-qtrust-300 ring-1 ring-inset ring-qtrust-300/25" aria-hidden="true"><ShieldCheckIcon className="h-4 w-4" /></span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold leading-snug text-white">Verify an attestation</h2>
          <p className="mt-0.5 text-xs text-night-ink-soft">Public, wallet-free, checked on-chain.</p>
        </div>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-qtrust-300/25 bg-qtrust-300/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-qtrust-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-qtrust-300 motion-reduce:animate-none" aria-hidden="true" /> Live</span>
      </div>

      <form
        action="/v"
        method="get"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get("assetId");
          verify(typeof value === "string" ? value : "");
        }}
      >
        <label htmlFor="verify-input" className="relative mt-5 block text-xs font-medium text-night-ink-soft">Asset ID <span className="font-normal text-night-ink-soft/80">(0x + 64 hex)</span></label>
        <div className="relative mt-2 flex items-stretch gap-2">
          <input
            id="verify-input"
            name="assetId"
            placeholder={EXAMPLE_ASSET_ID || undefined}
            spellCheck={false}
            autoComplete="off"
            inputMode="text"
            aria-describedby={error ? "verify-error verify-help" : "verify-help"}
            aria-invalid={error ? true : undefined}
            onChange={clearError}
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-night/80 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-night-ink-faint transition focus:border-quantum-soft focus:outline-none focus:ring-2 focus:ring-quantum-soft/20"
          />
          <button type="submit" disabled={pending} className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-quantum-soft px-4 py-2.5 text-sm font-semibold text-night transition hover:bg-quantum active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:pointer-events-none disabled:opacity-60">
            {pending ? "Opening…" : "Verify"} <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
        <p id="verify-help" className="relative mt-2.5 text-[11px] leading-relaxed text-night-ink-soft">Paste a full asset ID
          {EXAMPLE_ASSET_ID ? (
            <>
              {" "}or{" "}
              <button
                type="button"
                onClick={() => {
                  const input = document.getElementById("verify-input");
                  if (input instanceof HTMLInputElement) {
                    input.value = EXAMPLE_ASSET_ID;
                    clearError();
                    input.focus();
                  }
                }}
                className="cursor-pointer text-night-ink-soft underline decoration-night-ink-faint underline-offset-4 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                use the example
              </button>
            </>
          ) : null}
          . No wallet required.</p>
        {error ? <p id="verify-error" role="alert" className="relative mt-3 rounded-lg bg-night-danger-surface/80 px-3 py-2 text-xs font-medium text-night-danger ring-1 ring-inset ring-night-danger/30">{error}</p> : null}
      </form>

      <div className="relative mt-5 border-t border-white/10 pt-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-night-ink-soft/80">Verify independently</div>
        <CodeBlock label="Independent verification command" className="mt-2 overflow-x-auto rounded-xl border border-white/10 bg-night/70 px-3 py-2.5 text-[11px] leading-relaxed text-night-ink-soft">
          <code>{EXAMPLE_ASSET_ID ? `qtrust verify ${EXAMPLE_ASSET_ID.slice(0, 18)}…` : "qtrust verify <asset-id>"}</code>
        </CodeBlock>
        <Link href="/v" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-quantum-soft transition hover:text-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft">Learn about asset IDs <ArrowRightIcon className="h-3 w-3" aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
