import Link from "next/link";
import { Reveal } from "@/components/scroll-effects.client";
import { VideoFrame } from "@/components/ui/video-frame";
import { ArrowRightIcon } from "@/app/icons";

const DEMO_CHAPTERS = [
  { time: "00:00", label: "Scan" },
  { time: "00:40", label: "Risk" },
  { time: "01:25", label: "Plan" },
  { time: "02:05", label: "Attest" },
  { time: "02:40", label: "Verify" },
] as const;

/**
 * Homepage Dark Cinema-Framed Showcase Bay — puts the narrated walkthrough
 * inside a precision bezel with an integrated 5-chapter timestamp strip.
 */
export function DemoSection() {
  return (
    <section
      className="border-t border-night-edge bg-night-raised text-night-ink"
      aria-labelledby="demo-section-heading"
    >
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        <div data-reveal-group className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal variant="rise">
            <div>
              <p className="eyebrow-rule font-mono text-micro font-semibold uppercase tracking-[0.26em] text-quantum-soft">
                See it run
              </p>
              <h2
                id="demo-section-heading"
                className="mt-6 text-4xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl"
              >
                From scan to proof, <span className="text-night-ink-soft">on film.</span>
              </h2>
              <p className="mt-7 max-w-md text-sm leading-7 text-night-ink-soft">
                Three minutes from an invisible cryptographic estate to a record
                anyone can verify on-chain. Watch the full loop, then run it on
                your own.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/demo"
                  className="group inline-flex items-center gap-3 rounded-full bg-quantum-soft px-6 py-3.5 text-sm font-semibold text-night transition hover:-translate-y-0.5 hover:bg-quantum active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Watch the full demo
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/scanner"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-night-ink transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
                >
                  Run a scan
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal variant="rise">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-night p-2.5 shadow-2xl">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-quantum-soft/65 to-transparent"
              />
              <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                <span className="inline-flex items-center gap-2 font-mono text-label font-semibold uppercase tracking-[0.18em] text-night-ink-soft">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-quantum-soft" />
                  DEMO.BAY // 03:00 FULL LOOP
                </span>
                <span aria-hidden="true" className="font-mono text-label uppercase tracking-[0.14em] text-night-ink-soft">
                  16:9 · HD
                </span>
              </div>

              <VideoFrame
                src="/media/qtrust-demo.mp4"
                poster="/media/qtrust-demo-poster.jpg"
                title="Q-Trust full product walkthrough"
                className="aspect-video"
              />

              <ol
                aria-label="Demo chapters"
                className="mt-2.5 grid grid-cols-2 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-night-raised/70 sm:grid-cols-5 sm:divide-x sm:divide-y-0"
              >
                {DEMO_CHAPTERS.map((chapter) => (
                  <li key={chapter.time} className="flex flex-col gap-0.5 px-3 py-2.5">
                    <span className="font-mono text-label tabular-nums text-quantum-soft">
                      {chapter.time}
                    </span>
                    <span className="text-xs font-medium text-night-ink">
                      {chapter.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
