"use client";

import { useEffect } from "react";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center bg-canvas px-5 py-16 text-foreground">
      <div className="mx-auto w-full max-w-md rounded-xl border border-border bg-card p-8 text-center shadow-sm">
        <h1 className="mb-2 text-2xl font-semibold tracking-[-0.02em]">
          Something went wrong
        </h1>
        <p className="mb-6 text-sm leading-6 text-muted-foreground">
          An unexpected error occurred while rendering this page. The issue has been logged.
        </p>
        {error.digest ? (
          <p className="mb-6 font-mono text-xs tabular-nums text-muted-foreground">
            Error ID: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-qtrust-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-qtrust-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qtrust-600 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
