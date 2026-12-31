"use client";

import { useRef, useState } from "react";

interface Chapter {
  time: string;
  seconds: number;
  label: string;
  summary: string;
}

const CHAPTERS: Chapter[] = [
  { time: "00:00", seconds: 0, label: "Scan", summary: "Discover crypto across repos & TLS" },
  { time: "00:40", seconds: 40, label: "Risk", summary: "Score quantum exposure & priority" },
  { time: "01:20", seconds: 80, label: "Compliance", summary: "Map against NIST & CNSA 2.0" },
  { time: "02:00", seconds: 120, label: "Roadmap", summary: "Sequence the migration order" },
  { time: "02:40", seconds: 160, label: "Verify", summary: "Anchor & verify proof on-chain" },
];

function pauseOtherVideos(current: HTMLVideoElement) {
  document.querySelectorAll<HTMLVideoElement>("video").forEach((other) => {
    if (other !== current && !other.paused) other.pause();
  });
}

export function DemoWalkthroughPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  function jumpTo(index: number, seconds: number) {
    setActiveChapter(index);
    const video = videoRef.current;
    if (!video) return;
    pauseOtherVideos(video);
    video.currentTime = seconds;
    void video.play().catch(() => {
      // Autoplay may be blocked until user interaction; seeking still succeeded.
    });
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let current = 0;
    for (let i = CHAPTERS.length - 1; i >= 0; i -= 1) {
      if (t >= CHAPTERS[i].seconds) {
        current = i;
        break;
      }
    }
    if (current !== activeChapter) setActiveChapter(current);
  }

  function handlePlay() {
    if (videoRef.current) pauseOtherVideos(videoRef.current);
  }

  return (
    <div
      data-surface="night"
      className="overflow-hidden rounded-2xl border border-night-edge-strong bg-night-raised shadow-[var(--shadow-header-night)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-edge bg-night px-5 py-3 text-xs text-night-ink-soft">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-quantum" aria-hidden="true" />
          <span className="font-medium text-night-ink">Full product walkthrough · 3:00</span>
        </div>
        <span className="font-mono text-label uppercase tracking-[0.14em] text-night-ink-soft">
          1080p · Narrated · Click any chapter to jump
        </span>
      </div>

      <div className="bg-night p-2.5 sm:p-4">
        <video
          ref={videoRef}
          className="aspect-video w-full rounded-xl border border-night-edge bg-night focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
          src="/media/qtrust-demo.mp4"
          poster="/media/qtrust-demo-poster.jpg"
          title="Q-Trust full product walkthrough"
          controls
          preload="metadata"
          playsInline
          onPlay={handlePlay}
          onTimeUpdate={handleTimeUpdate}
        />
      </div>

      <ol
        aria-label="Walkthrough chapters"
        className="grid grid-cols-2 divide-y divide-night-edge border-t border-night-edge sm:grid-cols-5 sm:divide-x sm:divide-y-0"
      >
        {CHAPTERS.map((chapter, index) => {
          const isCurrent = index === activeChapter;
          return (
            <li key={chapter.time}>
              <button
                type="button"
                onClick={() => jumpTo(index, chapter.seconds)}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex h-full w-full cursor-pointer flex-col items-start px-4 py-3 text-left transition-colors duration-[var(--dur-micro)] ease-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-quantum-soft ${
                  isCurrent
                    ? "bg-night text-night-ink"
                    : "bg-night-raised text-night-ink-soft hover:bg-night/60 hover:text-night-ink"
                }`}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-label tabular-nums text-quantum-soft">
                    {chapter.time}
                  </span>
                  {isCurrent ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-quantum" aria-hidden="true" />
                  ) : null}
                </span>
                <span className="mt-1 text-xs font-semibold text-night-ink">
                  {chapter.label}
                </span>
                <span className="mt-0.5 text-label leading-4 text-night-ink-soft">
                  {chapter.summary}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
