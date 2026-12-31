"use client";

/**
 * Count-up for numeric metrics and proof figures.
 *
 * Modes:
 * - "roll" (default): IntersectionObserver fires once; lazy-loaded GSAP tweens
 *   a plain object and writes textContent directly (never touches React state).
 * - "reel": Mechanical slot-reel odometer for headline integers (<= 4 digits,
 *   decimals === 0). Renders exact final text in `sr-only` and statically on
 *   SSR/jsdom/reduced-motion so tests and no-JS never see a `0` flash.
 * - "instant": Operational dashboard mode — zero GSAP, immediate final value.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/motion";

export type CountUpMode = "roll" | "reel" | "instant";

export interface CountUpProps {
  to: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  delayMs?: number;
  format?: "plain" | "grouped";
  mode?: CountUpMode;
}

const REEL_DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;
const REEL_STAGGER_MS = 55;
const REEL_MAX_DIGITS = 4;
const REEL_SUFFIX_OFFSET_MS = 520;

function formatNumber(
  value: number,
  decimals: number,
  format: "plain" | "grouped",
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return format === "grouped"
    ? safe.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : decimals > 0
      ? safe.toFixed(decimals)
      : String(Math.round(safe));
}

function countDigits(text: string): number {
  let count = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 48 && code <= 57) count += 1;
  }
  return count;
}

export function CountUp({
  to,
  className = "",
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 0.9,
  delayMs = 0,
  format = "plain",
  mode = "roll",
}: CountUpProps) {
  const safeDelayMs = Math.max(0, delayMs);
  const rootRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const finalFormatted = useMemo(
    () => formatNumber(to, decimals, format),
    [to, decimals, format],
  );
  const finalText = `${prefix}${finalFormatted}${suffix}`;

  const canUseReel =
    mode === "reel" &&
    decimals === 0 &&
    Number.isFinite(to) &&
    countDigits(finalFormatted) > 0 &&
    countDigits(finalFormatted) <= REEL_MAX_DIGITS;

  const effectiveMode: CountUpMode =
    mode === "instant" ? "instant" : canUseReel ? "reel" : "roll";

  // "static" guarantees zero `0` flash on SSR, jsdom, and reduced-motion.
  const [reelPhase, setReelPhase] = useState<"static" | "armed" | "spinning">("static");

  useEffect(() => {
    if (effectiveMode !== "reel") return;
    const el = rootRef.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      return;
    }
    let rafOuter = 0;
    let rafInner = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setReelPhase("armed");
          rafOuter = requestAnimationFrame(() => {
            rafInner = requestAnimationFrame(() => {
              setReelPhase("spinning");
            });
          });
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafOuter) cancelAnimationFrame(rafOuter);
      if (rafInner) cancelAnimationFrame(rafInner);
    };
  }, [effectiveMode]);

  useEffect(() => {
    if (effectiveMode !== "roll") return;
    const el = textRef.current;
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
          el.textContent = `${prefix}${formatNumber(state.value, decimals, format)}${suffix}`;
        };
        const tween = gsap.to(state, {
          value: to,
          duration,
          delay: safeDelayMs / 1000,
          ease: "power3.out",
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
          { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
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
  }, [effectiveMode, to, decimals, format, prefix, suffix, duration, safeDelayMs, finalText]);

  if (effectiveMode === "instant") {
    return (
      <span className={`tabular-nums ${className}`.trim()}>
        {finalText}
      </span>
    );
  }

  if (effectiveMode === "reel") {
    const chars = finalFormatted.split("");
    const totalDigits = countDigits(finalFormatted);
    const digitPositions = chars.reduce<number[]>((acc, ch) => {
      const prev = acc.length > 0 ? acc[acc.length - 1] : 0;
      acc.push(ch >= "0" && ch <= "9" ? prev + 1 : prev);
      return acc;
    }, []);
    const affixVisible = reelPhase === "spinning";

    return (
      <span
        ref={rootRef}
        className={`inline-flex items-baseline tabular-nums ${className}`.trim()}
      >
        <span className="sr-only">{finalText}</span>
        {reelPhase === "static" ? (
          <span aria-hidden="true">{finalText}</span>
        ) : (
          <span aria-hidden="true" className="inline-flex items-baseline">
            {prefix ? (
              <span
                className="inline-block transition-opacity duration-200 ease-out motion-reduce:opacity-100 motion-reduce:transition-none"
                style={{
                  opacity: affixVisible ? 1 : 0,
                  transitionDelay: `${safeDelayMs + REEL_SUFFIX_OFFSET_MS}ms`,
                }}
              >
                {prefix}
              </span>
            ) : null}
            {chars.map((char, idx) => {
              const isDigit = char >= "0" && char <= "9";
              if (!isDigit) {
                return (
                  <span key={`sep-${idx}`} className="inline-block">
                    {char}
                  </span>
                );
              }
              const targetDigit = Number(char);
              const fromRight = totalDigits - digitPositions[idx];
              const colDelayMs = safeDelayMs + fromRight * REEL_STAGGER_MS;
              const translateY = reelPhase === "spinning" ? -targetDigit : 0;

              return (
                <span key={`digit-${idx}`} className="reel-window">
                  <span
                    className="reel-col"
                    style={{
                      transform: `translate3d(0, ${translateY}em, 0)`,
                      transitionDelay: `${colDelayMs}ms`,
                    }}
                  >
                    {REEL_DIGITS.map((d) => (
                      <span key={d} className="block h-[1em] leading-none">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
              );
            })}
            {suffix ? (
              <span
                className="inline-block transition-opacity duration-200 ease-out motion-reduce:opacity-100 motion-reduce:transition-none"
                style={{
                  opacity: affixVisible ? 1 : 0,
                  transitionDelay: `${safeDelayMs + REEL_SUFFIX_OFFSET_MS}ms`,
                }}
              >
                {suffix}
              </span>
            ) : null}
          </span>
        )}
      </span>
    );
  }

  return (
    <span ref={textRef} className={`tabular-nums ${className}`.trim()}>
      {finalText}
    </span>
  );
}
