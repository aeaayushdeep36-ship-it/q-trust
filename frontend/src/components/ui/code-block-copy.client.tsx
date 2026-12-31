"use client";

import { useEffect, useState } from "react";
import { CodeBlock, CodeBlockFrame } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";

export interface CodeBlockWithCopyProps {
  /** Raw string copied to clipboard and rendered inside `<pre>`. */
  code: string;
  /** Accessible name for the scrollable `<pre>` region. */
  label: string;
  title?: string;
  language?: string;
  className?: string;
  preClassName?: string;
}

export function CodeBlockWithCopy({
  code,
  label,
  title,
  language,
  className,
  preClassName,
}: CodeBlockWithCopyProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // Clipboard API unavailable (e.g. non-secure context): silently ignore.
    }
  }

  return (
    <CodeBlockFrame
      title={title ?? label}
      language={language}
      className={className}
      headerActions={
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-live="polite"
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-label font-medium uppercase tracking-[0.1em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft",
            copied
              ? "border-night-success/40 bg-night-success-surface text-night-success"
              : "border-white/15 bg-night text-night-ink-soft hover:border-quantum/45 hover:text-white",
          )}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      }
    >
      <CodeBlock
        label={label}
        className={cn(
          "overflow-x-auto px-4 py-3.5 font-mono text-xs leading-6 text-night-ink",
          preClassName,
        )}
      >
        {code}
      </CodeBlock>
    </CodeBlockFrame>
  );
}
