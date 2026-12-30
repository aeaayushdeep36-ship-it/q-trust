"use client";

/**
 * Count-up for numeric metrics and proof figures. IntersectionObserver fires
 * once; GSAP tweens a plain object and writes textContent directly — high-
 * frequency animation never touches React state. Reduced motion and SSR render
 * the exact formatted final value immediately.
 */
import { useEffect, useRef } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

export interface CountUpProps {
  to: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  format?: "plain" | "grouped";
}

function formatValue(
  value: number,
  decimals: number,
  format: "plain" | "grouped",
  prefix: string,
  suffix: string,
): string {
  const safe = Number.isFinite(value) ? value : 0;
  const formatted =
    format === "grouped"
      ? safe.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : decimals > 0
        ? safe.toFixed(decimals)
        : String(Math.round(safe));
  return `${prefix}${formatted}${suffix}`;
}

export function CountUp({
  to,
  className = "",
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.2,
  format = "plain",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = formatValue(to, decimals, format, prefix, suffix);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      el.textContent = finalText;
      return;
    }
    let cleanup: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;
    let cancelled = false;

    void (async () => {
      try {
        const { gsap } = await loadGsap();
        if (cancelled) return;
        const state = { value: 0 };
        const step = decimals > 0 ? Math.pow(10, -decimals) : 1;
        const render = () => {
          el.textContent = formatValue(state.value, decimals, format, prefix, suffix);
        };
        const tween = gsap.to(state, {
          value: to,
          duration,
          ease: "power2.out",
          snap: { value: step },
          onUpdate: render,
          onComplete: () => {
            el.textContent = finalText;
          },
          paused: true,
        });
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              tween.play();
              observer?.disconnect();
            }
          },
          { threshold: 0.3 },
        );
        observer.observe(el);
        cleanup = () => {
          tween.kill();
        };
      } catch {
        // GSAP failed to load: figure stays at server-rendered final value.
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      cleanup?.();
    };
  }, [to, decimals, format, prefix, suffix, duration, finalText]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {finalText}
    </span>
  );
}
