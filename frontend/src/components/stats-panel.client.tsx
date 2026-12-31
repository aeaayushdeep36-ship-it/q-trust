"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CHAIN } from "@/lib/config";
import { API_BASE_URL } from "@/lib/api";
import { TESTS_AND_AUDITS } from "@/lib/public-stats";
import { Reveal } from "@/components/scroll-effects.client";
import { CountUp } from "@/components/ui/count-up.client";
import { BeakerIcon, ChartBarIcon, ClockIcon, CpuChipIcon, ShieldCheckIcon } from "@/app/icons";

interface HealthPayload {
  status: string;
  chain_id: number;
  relayer: string;
}

const HEALTH_CACHE_KEY = "qtrust.health";
const HEALTH_CACHE_TTL_MS = 60_000;

function readCachedHealth(): HealthPayload | null {
  try {
    const raw = sessionStorage.getItem(HEALTH_CACHE_KEY);
    if (!raw) return null;
    const cached: unknown = JSON.parse(raw);
    if (!cached || typeof cached !== "object") return null;
    const { at, health } = cached as { at?: unknown; health?: unknown };
    if (typeof at !== "number" || Date.now() - at > HEALTH_CACHE_TTL_MS) return null;
    if (
      !health ||
      typeof health !== "object" ||
      typeof (health as HealthPayload).status !== "string" ||
      typeof (health as HealthPayload).chain_id !== "number" ||
      typeof (health as HealthPayload).relayer !== "string"
    ) {
      return null;
    }
    return health as HealthPayload;
  } catch {
    return null;
  }
}

function writeCachedHealth(health: HealthPayload): void {
  try {
    sessionStorage.setItem(HEALTH_CACHE_KEY, JSON.stringify({ at: Date.now(), health }));
  } catch {
    // Storage unavailable — the fetch result is still shown for this view.
  }
}

export function StatsTicker() {
  return (
    <div className="overflow-hidden border-y border-night-edge bg-night-raised px-5 py-3 text-center font-mono text-label font-semibold uppercase tracking-[0.22em] text-night-ink-soft">
      {CHAIN.name} · ID {CHAIN.id}{" "}
      <span className="mx-3 text-quantum-soft" aria-hidden="true">●</span>{" "}
      Public verification layer · Hash-only on-chain
    </div>
  );
}

export function PublicStatsClient() {
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const run = () => {
      if (cancelled) return;
      const cached = readCachedHealth();
      if (cached) {
        setHealth(cached);
        return;
      }
      fetch(`${API_BASE_URL.replace(/\/$/, "")}/health`, {
        signal: controller.signal,
        cache: "no-store",
      })
        .then(async (response) => {
          if (!response.ok) throw new Error(`${response.status}`);
          const payload = (await response.json()) as HealthPayload;
          if (!cancelled) {
            writeCachedHealth(payload);
            setHealth(payload);
          }
        })
        .catch((reason) => {
          if (!cancelled && !controller.signal.aborted) {
            setError(reason instanceof Error ? reason.message : String(reason));
          }
        });
    };

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      timeoutId = setTimeout(run, 1500);
    }
    return () => {
      cancelled = true;
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      else if (idleId !== undefined) window.cancelIdleCallback(idleId);
      controller.abort();
    };
  }, []);

  const isLive = health?.status === "ok" || health?.status === "healthy";
  const stats = [
    {
      label: "Tests and audits",
      value: <CountUp to={TESTS_AND_AUDITS} />,
      sub: "Contract, inspector, SDK, and backend coverage",
      icon: BeakerIcon,
    },
    {
      label: "Network",
      value: CHAIN.name,
      sub: `Chain ID ${CHAIN.id} · ${isLive ? "API live" : error ? "API offline" : "checking"}`,
      icon: CpuChipIcon,
    },
  ];

  return (
    <section className="border-y border-night-edge bg-night text-night-ink" aria-labelledby="stats-heading">
      <StatsTicker />
      <div className="mx-auto max-w-[88rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl border border-night-edge bg-night-raised p-6 shadow-2xl sm:p-8 lg:p-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/65 to-transparent"
          />

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="stats-heading"
                className="eyebrow-rule font-mono text-micro font-bold uppercase tracking-[0.26em] text-quantum-soft"
              >
                The system, in public
              </h2>
              <p className="mt-3 text-sm text-night-ink-soft">
                Signals that make the protocol inspectable before it is trusted.
              </p>
            </div>
            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs ${
                isLive
                  ? "border-quantum-soft/45 bg-quantum-soft/10 text-quantum-soft"
                  : "border-night-edge bg-night text-night-ink-soft"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-quantum-soft" : "bg-night-ink-faint"}`}
                aria-hidden="true"
              />
              {isLive ? "API live" : error ? "API unavailable" : "Checking API…"}
              <ClockIcon className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>

          <Reveal variant="rise">
            <dl className="mt-8 grid border-y border-white/10 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`py-7 sm:px-6 lg:py-8 ${
                    index % 2 === 1 ? "border-t border-white/10 sm:border-l sm:border-t-0" : "sm:pl-0"
                  }`}
                >
                  <dt className="flex items-center gap-2 font-mono text-label font-semibold uppercase tracking-[0.2em] text-night-ink-soft">
                    <stat.icon className="h-3.5 w-3.5 text-quantum-soft" aria-hidden="true" />
                    {stat.label}
                  </dt>
                  <dd className="mt-4 font-mono text-3xl font-semibold tracking-[-0.04em] text-night-ink tabular-nums sm:text-4xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-2 max-w-[18rem] text-xs leading-5 text-night-ink-soft">
                    {stat.sub}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-night-ink-soft">
            <Link
              href="/scanner"
              className="inline-flex items-center gap-2 transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
            >
              <ChartBarIcon className="h-3.5 w-3.5 text-quantum-soft" aria-hidden="true" />
              Run a scan
            </Link>
            <Link
              href="/v"
              className="inline-flex items-center gap-2 transition hover:text-night-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
            >
              <ShieldCheckIcon className="h-3.5 w-3.5 text-quantum-soft" aria-hidden="true" />
              Verify an asset
            </Link>
            <span className="inline-flex items-center gap-2 font-mono text-label uppercase tracking-wider">
              <span className="h-1.5 w-1.5 rounded-full bg-quantum-soft" aria-hidden="true" />
              Same-origin API proxy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
