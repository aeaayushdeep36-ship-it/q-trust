import Link from "next/link";
import { VideoFrame } from "@/components/ui/video-frame";
import { ArrowRightIcon } from "@/app/icons";

const DEMO_CHAPTERS = [
  { time: "00:00", label: "Scan" },
  { time: "00:40", label: "Risk" },
  { time: "01:25", label: "Plan" },
  { time: "02:05", label: "Attest" },
  { time: "02:40", label: "Verify" },
] as const;

export function DemoSection() {
  return (
    <section
      className="border-t border-night-edge bg-night-raised text-night-ink"
      aria-labelledby="demo-section-heading"
    >
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h2
              id="demo-section-heading"
              className="text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl"
            >
              From scan to proof, on film.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-night-ink-soft">
              3 minutes from an invisible cryptographic estate to a record
              anyone can verify on-chain. Watch the full loop, then run it on
              your own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex items-center gap-2.5 rounded-lg bg-quantum-soft px-6 py-3 text-sm font-semibold text-night transition duration-[var(--dur-micro)] ease-brand hover:bg-quantum active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Watch the full demo
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/scanner"
                className="inline-flex items-center gap-2 rounded-lg border border-night-edge-strong px-6 py-3 text-sm font-semibold text-night-ink transition duration-[var(--dur-micro)] ease-brand hover:border-night-ink-soft hover:bg-night active:scale-[0.985] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
              >
                Run a scan
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-night-edge-strong bg-night p-2.5">
            <div className="flex items-center justify-between px-3 pb-2.5 pt-1 text-xs text-night-ink-soft">
              <span className="font-medium text-night-ink">
                Full walkthrough · 3:00
              </span>
              <span aria-hidden="true">16:9 · HD</span>
            </div>

            <VideoFrame
              src="/media/qtrust-demo.mp4"
              poster="/media/qtrust-demo-poster.jpg"
              title="Q-Trust full product walkthrough"
              className="aspect-video"
            />

            <ol
              aria-label="Demo chapters"
              className="mt-2.5 grid grid-cols-2 divide-y divide-night-edge overflow-hidden rounded-lg border border-night-edge bg-night-raised/70 sm:grid-cols-5 sm:divide-x sm:divide-y-0"
            >
              {DEMO_CHAPTERS.map((chapter) => (
                <li key={chapter.time} className="flex flex-col gap-0.5 px-3 py-2.5">
                  <span className="font-mono text-xs tabular-nums text-quantum-soft">
                    {chapter.time}
                  </span>
                  <span className="text-xs font-medium text-night-ink">
                    {chapter.label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
