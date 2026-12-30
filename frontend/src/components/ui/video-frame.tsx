"use client";

import type { ReactNode, SyntheticEvent } from "react";

/**
 * Consistent, accessible video shell used across the demo surfaces.
 *
 * Native `controls` keep the media operable by keyboard and assistive tech
 * without bespoke UI. `preload="metadata"` loads only the first frame + length,
 * so a page full of clips does not pull megabytes until the visitor hits play.
 * Same-origin `/media/*.mp4` is permitted by the site CSP (default-src 'self').
 */
export function VideoFrame({
  src,
  title,
  poster,
  className = "",
  children,
}: {
  src: string;
  title: string;
  className?: string;
  poster?: string;
  children?: ReactNode;
}) {
  const videoSrc = !poster && !src.includes("#") ? `${src}#t=0.5` : src;

  function handlePlay(event: SyntheticEvent<HTMLVideoElement>) {
    const current = event.currentTarget;
    document.querySelectorAll<HTMLVideoElement>("video").forEach((video) => {
      if (video !== current && !video.paused) {
        video.pause();
      }
    });
  }

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl border border-night-edge bg-night-raised shadow-lg shadow-black/30 ${className}`}
    >
      <video
        className="h-full w-full bg-night-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-soft"
        src={videoSrc}
        poster={poster}
        title={title}
        controls
        preload="metadata"
        playsInline
        onPlay={handlePlay}
      />
      {children ? (
        <figcaption className="border-t border-night-edge bg-night/80 px-4 py-2.5 text-xs text-night-ink-soft">
          {children}
        </figcaption>
      ) : null}
    </figure>
  );
}
