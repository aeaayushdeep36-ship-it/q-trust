"use client";

/**
 * Lightweight word-by-word clip reveal for section display headings.
 *
 * Progressive enhancement:
 * - SSR and no-JS render full text immediately (hidden state is gated on `html.js`).
 * - `prefers-reduced-motion: reduce` disables transforms/transitions via CSS and
 *   skips observing in JS.
 * - `IntersectionObserver` triggers once (`threshold: 0.2`) with GPU-composited
 *   `transform` + `opacity` only.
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

export function WordReveal({
  text,
  as: Tag = "span",
  className = "",
  delayMs = 0,
  staggerMs = 42,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.2, rootMargin: "0px 0px -24px 0px" },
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
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <span
            className="word-reveal-word inline-block"
            style={{
              transitionDelay: `${delayMs + idx * staggerMs}ms`,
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
