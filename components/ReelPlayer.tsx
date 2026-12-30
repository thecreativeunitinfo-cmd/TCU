"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Film, Play, Volume2, VolumeX } from "lucide-react";
import { SteppedStripes } from "@/components/SteppedStripes";

interface ReelPlayerProps {
  title: string;
  posterSrc?: string | null;
  posterAlt: string;
  videoSrc?: string | null;
  youtubeId?: string | null;
  withAudio?: boolean;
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
  withAudio = false,
  aspect = "16:9",
  badge,
  caption,
}: ReelPlayerProps) {
  const figureRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ytActive, setYtActive] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(!withAudio);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const { scrollYProgress } = useScroll({
    target: figureRef,
    offset: ["start end", "center center"],
  });

  const settleScale = useTransform(scrollYProgress, [0, 1], [0.975, 1]);

  // Lazy-hydrate video bytes only when the player scrolls within 240px of the viewport.
  useEffect(() => {
    const container = figureRef.current;
    if (!container || !videoSrc || shouldLoadVideo) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: "240px 0px" }
    );

    loadObserver.observe(container);
    return () => loadObserver.disconnect();
  }, [videoSrc, shouldLoadVideo]);

  // Viewport-gated autoplay (defaulting to Sound On when permitted, falling back to muted if blocked).
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !videoSrc || !shouldLoadVideo) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const playObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.muted = withAudio ? isMutedRef.current : true;
            el.play().catch(() => {
              if (!el.muted) {
                el.muted = true;
                isMutedRef.current = true;
                setIsMuted(true);
                el.play().catch(() => {
                  // Autoplay fallback handled silently by poster image.
                });
              }
            });
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.25 }
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [videoSrc, shouldLoadVideo, withAudio]);

  const handleToggleAudio = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    const el = videoRef.current;
    if (el) {
      el.muted = nextMuted;
      if (!nextMuted) {
        el.volume = 1;
        el.play().catch(() => {
          // Ignore playback promise rejection if blocked by user agent.
        });
      }
    }
  };

  const aspectClass = ASPECT_CLASSES[aspect];

  return (
    <motion.figure
      ref={figureRef}
      style={aspect === "16:9" ? { scale: settleScale } : undefined}
      whileHover={aspect !== "16:9" ? { y: -4 } : undefined}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden rounded-[14px] border-[1.5px] border-navy/15 bg-white ${
        aspect !== "16:9" ? "mx-auto w-full max-w-[340px] sm:max-w-none" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          videoSrc || posterSrc ? "bg-navy" : "tcu-light-grid bg-paper"
        } ${aspectClass}`}
      >
        {videoSrc && shouldLoadVideo ? (
          <>
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc ?? undefined}
              autoPlay
              muted={withAudio ? isMuted : true}
              loop
              playsInline
              disablePictureInPicture
              preload="metadata"
              aria-label={title}
              className="pointer-events-none h-full w-full object-cover"
            />
            {withAudio ? (
              <button
                type="button"
                onClick={handleToggleAudio}
                aria-label={isMuted ? "Turn sound on" : "Mute sound"}
                aria-pressed={!isMuted}
                className="absolute right-3 bottom-3 z-10 inline-flex min-h-[38px] items-center gap-2 rounded-full border border-white/25 bg-navy/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:border-lime hover:bg-navy"
              >
                {isMuted ? (
                  <>
                    <VolumeX
                      className="h-3.5 w-3.5 text-lime"
                      aria-hidden="true"
                    />
                    <span>Sound Off</span>
                  </>
                ) : (
                  <>
                    <Volume2
                      className="h-3.5 w-3.5 text-lime"
                      aria-hidden="true"
                    />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            ) : null}
          </>
        ) : youtubeId && ytActive ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : posterSrc ? (
          <>
            <Image
              src={posterSrc}
              alt={posterAlt}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover transition duration-700 ease-out hover:scale-[1.015]"
            />
            {youtubeId ? (
              <button
                type="button"
                onClick={() => setYtActive(true)}
                aria-label={`Play ${title}`}
                className="absolute inset-0 flex items-center justify-center bg-navy/25 transition hover:bg-navy/15"
              >
                <motion.span
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-navy text-lime shadow-lg transition hover:bg-blue hover:text-white"
                >
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </motion.span>
              </button>
            ) : null}
          </>
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5 pt-14">
            <div className="my-auto space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-blue">
                <Film className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-display text-2xl uppercase leading-tight tracking-wide text-navy sm:text-3xl">
                {title}
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {posterAlt}
              </p>
            </div>
            <SteppedStripes
              align="right"
              className="ml-auto w-32"
              barHeightClass="h-1"
            />
          </div>
        )}

        {badge && !ytActive ? (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-navy/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-lime backdrop-blur">
            {badge}
          </span>
        ) : null}
      </div>

      {caption ? (
        <figcaption className="border-t border-navy/10 bg-paper px-4 py-3 text-xs text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}
