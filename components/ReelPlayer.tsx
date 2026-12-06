"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

interface ReelPlayerProps {
  title: string;
  posterSrc: string;
  posterAlt: string;
  videoSrc?: string | null;
  youtubeId?: string | null;
  aspect?: "16:9" | "9:16" | "4:5";
  badge?: string;
  caption?: string;
}

const ASPECT_CLASSES: Record<NonNullable<ReelPlayerProps["aspect"]>, string> = {
  "16:9": "aspect-video",
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
};

export function ReelPlayer({
  title,
  posterSrc,
  posterAlt,
  videoSrc,
  youtubeId,
  aspect = "16:9",
  badge,
  caption,
}: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ytActive, setYtActive] = useState(false);

  // Viewport-gated autoplay for short muted MP4 loops, respecting prefers-reduced-motion.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSrc) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {
              // Autoplay fallback handled silently by poster + native controls.
            });
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc]);

  const aspectClass = ASPECT_CLASSES[aspect];

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-white/15 bg-surface ${
        aspect !== "16:9" ? "mx-auto w-full max-w-[340px] sm:max-w-none" : ""
      }`}
    >
      <div className={`relative w-full overflow-hidden bg-black ${aspectClass}`}>
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label={title}
            className="h-full w-full object-cover"
          />
        ) : youtubeId && ytActive ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <>
            <Image
              src={posterSrc}
              alt={posterAlt}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
            {youtubeId ? (
              <button
                type="button"
                onClick={() => setYtActive(true)}
                aria-label={`Play ${title}`}
                className="absolute inset-0 flex items-center justify-center bg-black/35 transition hover:bg-black/20"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-stack-orange text-black transition hover:scale-105 hover:bg-stack-yellow">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </button>
            ) : null}
          </>
        )}

        {badge ? (
          <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/20 bg-black/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-stack-yellow sm:tracking-[0.16em]">
            {badge}
          </span>
        ) : null}
      </div>

      {caption ? (
        <figcaption className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-ink-muted">
          <span className="block font-semibold text-ink sm:inline">{title}</span>
          <span className="mx-2 hidden text-white/30 sm:inline">·</span>
          <span className="mt-0.5 block sm:mt-0 sm:inline">{caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
