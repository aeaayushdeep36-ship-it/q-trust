"use client";

import { useEffect, useState } from "react";

/**
 * Regulatory deadline countdown — live day counters to the four canonical
 * PQC transition dates, paired with a 2026→2035 horizontal temporal pressure
 * rail. Hydration-safe: labels render server-side, numbers fill in after mount.
 * NIST IR 8547 was finalized on 2026-10-27.
 */

const DEADLINES = [
  {
    date: "2027-01-01",
    railPercent: 11.1,
    label: "CNSA 2.0 acquisitions",
    copy: "New national-security-system acquisitions must be CNSA 2.0-capable.",
    source: "NSA CNSA 2.0",
  },
  {
    date: "2030-01-01",
    railPercent: 44.4,
    label: "Deprecation begins",
    copy: "NIST IR 8547 (final, 2026-10-27) deprecates quantum-vulnerable algorithms; CNSA 2.0 classical exclusivity starts.",
    source: "NIST IR 8547 (final) · NSA",
  },
  {
    date: "2033-01-01",
    railPercent: 77.8,
    label: "NSS classical cutoff",
    copy: "Operating systems, browsers, servers, and cloud must be post-quantum across national security systems.",
    source: "NSA CNSA 2.0",
  },
  {
    date: "2035-01-01",
    railPercent: 100,
    label: "Disallowed",
    copy: "NIST IR 8547 (final, 2026-10-27) disallows quantum-vulnerable cryptography entirely.",
    source: "NIST IR 8547 (final)",
  },
] as const;

const WINDOW_START_MS = new Date("2026-01-01T00:00:00Z").getTime();
const WINDOW_END_MS = new Date("2035-01-01T00:00:00Z").getTime();

function daysUntil(dateIso: string, now: Date): number {
  const target = new Date(`${dateIso}T00:00:00Z`).getTime();
  return Math.ceil((target - now.getTime()) / 86_400_000);
}

export function DeadlineCountdown() {
  const [days, setDays] = useState<number[] | null>(null);
  const [elapsedFraction, setElapsedFraction] = useState(0.08);

  useEffect(() => {
    const id = setTimeout(() => {
      const now = new Date();
      setDays(DEADLINES.map((d) => daysUntil(d.date, now)));
      const raw = (now.getTime() - WINDOW_START_MS) / (WINDOW_END_MS - WINDOW_START_MS);
      setElapsedFraction(Math.min(1, Math.max(0.04, raw)));
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const soonest = days ? Math.min(...days) : null;

  return (
    <div className="mt-10">
      <div className="mb-4 rounded-xl border border-night-edge bg-night-raised px-4 py-3.5">
        <div className="mb-2 flex items-center justify-between text-xs text-night-ink-soft">
          <span className="font-mono tabular-nums">2026</span>
          <span className="hidden sm:inline">NIST IR 8547 &amp; CNSA 2.0 transition window</span>
          <span className="font-mono tabular-nums">2035 cutoff</span>
        </div>
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-night-edge">
          <div
            aria-hidden="true"
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--race-broken)] via-[var(--race-weakened)] to-[var(--race-safe)] transition-transform duration-700 ease-instrument motion-reduce:transition-none"
            style={{ transform: `scaleX(${elapsedFraction})` }}
          />
          {DEADLINES.map((d) => (
            <span
              key={d.date}
              aria-hidden="true"
              className="absolute top-0 h-full w-px bg-white/55"
              style={{ left: `${d.railPercent}%` }}
            />
          ))}
        </div>
      </div>

      <div
        className="grid gap-px overflow-hidden rounded-xl border border-night-edge bg-night-edge sm:grid-cols-2 lg:grid-cols-4"
        data-testid="deadline-countdown"
      >
        {DEADLINES.map((d, i) => {
          const value = days ? days[i] : null;
          const tone =
            value === null
              ? "text-night-ink-soft"
              : value < 800
                ? "text-[var(--race-broken)]"
                : value < 2200
                  ? "text-[var(--race-weakened)]"
                  : "text-[var(--race-safe)]";
          return (
            <div key={d.date} className="bg-night p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-night-ink-soft">
                  {d.label}
                </span>
                <span className="rounded border border-night-edge bg-night-raised px-1.5 py-0.5 font-mono text-label tabular-nums text-night-ink-soft">
                  {d.date.slice(0, 4)}
                </span>
              </div>
              <div
                className={`mt-3 text-3xl font-semibold tabular-nums tracking-tight ${tone}`}
              >
                {value === null ? "––––" : value.toLocaleString("en-US")}
                {value !== null && (
                  <span className="ml-1.5 text-xs font-normal text-night-ink-soft">
                    days
                  </span>
                )}
              </div>
              <p className="mt-3 text-xs leading-5 text-night-ink-soft">{d.copy}</p>
              <p className="mt-2 text-label text-night-ink-soft">
                {d.source}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-night-ink-soft">
        {soonest !== null
          ? `${soonest.toLocaleString("en-US")} days until the first binding date. Counters are computed live in your browser.`
          : "Counters are computed live in your browser."}{" "}
        IR 8547 was finalized on 2026-10-27, making the 2030/2035 dates
        official NIST guidance. The window, not the day, is the point.
      </p>
    </div>
  );
}
