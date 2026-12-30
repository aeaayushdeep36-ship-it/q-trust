"use client";

import { useEffect } from "react";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled root application error:", error);
  }, [error]);

  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-screen items-center justify-center bg-night px-5 py-16 font-sans text-night-ink antialiased">
        <main className="mx-auto w-full max-w-md rounded-2xl border border-night-edge bg-night-raised p-8 text-center shadow-2xl">
          <h1 className="mb-2 font-display text-2xl font-semibold tracking-[-0.02em] text-night-ink">
            Something went wrong
          </h1>
          <p className="mb-6 text-sm leading-6 text-night-ink-soft">
            An unexpected error occurred while rendering the application. The issue has been logged.
          </p>
          {error.digest ? (
            <p className="mb-6 font-mono text-xs tabular-nums text-night-ink-soft">
              Error ID: {error.digest}
            </p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-quantum-soft px-5 py-2.5 text-sm font-semibold text-night transition-colors hover:bg-quantum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft focus-visible:ring-offset-2 focus-visible:ring-offset-night"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
