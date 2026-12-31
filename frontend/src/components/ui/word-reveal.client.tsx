"use client";

/**
 * Lightweight word-by-word clip reveal for section display headings.
 *
 * Progressive enhancement:
 * - SSR and no-JS render full text immediately (hidden state is gated on `html.js`).
 * - Descender-safe mask (`overflow-clip pb-[0.08em] -mb-[0.08em]`) prevents clipping
 *   `g`, `y`, `p`, `q` descenders.
 * - Total stagger delay is hard-capped at 180ms (`36ms` default x 5 words) so
 *   longer headlines never drag.
 * - GPU-composited `transform` + `opacity` only (zero `letter-spacing` or `blur`).
 */
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export interface WordRevealProps {
  text: string;
  as?: "span" | "p" | "h1" | "h2" | "h3";
  className?: string;
  delayMs?: number;
  staggerMs?: number;
}

const MAX_STAGGER_MS = 180;

export function WordReveal({
  text,
  as: Tag = "span",
  className = "",
  delayMs = 0,
  staggerMs = 36,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const safeDelayMs = Math.max(0, delayMs);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag
      ref={ref as never}
      className={`word-reveal ${visible ? "word-reveal-in" : ""} ${className}`.trim()}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-clip pb-[0.08em] -mb-[0.08em] align-bottom"
        >
          <span
            className="word-reveal-word inline-block"
            style={{
              transitionDelay: `${safeDelayMs + Math.min(idx * staggerMs, MAX_STAGGER_MS)}ms`,
            }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
