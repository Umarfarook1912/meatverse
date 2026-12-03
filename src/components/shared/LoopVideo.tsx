'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import type { LoopVideoProps } from '@/types/components';

const PHONE_QUERY = '(max-width: 767px)';
const VISIBLE_RATIO = 0.2;

/** Latest visible share of each mounted clip. Shared so phones can play one clip at a time. */
const ratios = new Map<HTMLVideoElement, number>();
let observer: IntersectionObserver | null = null;
let hiddenListener = false;

function syncPlayback() {
  const phone = window.matchMedia(PHONE_QUERY).matches;
  const visible = [...ratios].filter(([, ratio]) => ratio >= VISIBLE_RATIO && !document.hidden).sort((a, b) => b[1] - a[1]);
  const allowed = new Set((phone ? visible.slice(0, 1) : visible).map(([element]) => element));
  for (const element of ratios.keys()) {
    if (allowed.has(element)) {
      element.play().catch(() => undefined);
    } else if (!element.paused) {
      element.pause();
    }
  }
}

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target instanceof HTMLVideoElement) ratios.set(entry.target, entry.intersectionRatio);
        }
        syncPlayback();
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );
  }
  if (!hiddenListener) {
    hiddenListener = true;
    document.addEventListener('visibilitychange', syncPlayback);
  }
  return observer;
}

/** Muted looping clip that only loads and plays while it is on screen. Phones play one clip at a time. */
export function LoopVideo({ video, poster, alt, sizes, className }: LoopVideoProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  /** The poster downloads only when the clip is close to the screen, so it does not compete with the hero on load. */
  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: '600px' },
    );
    nearObserver.observe(element);
    return () => nearObserver.disconnect();
  }, [reduce]);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    const io = getObserver();
    ratios.set(element, 0);
    io.observe(element);
    return () => {
      io.unobserve(element);
      ratios.delete(element);
      element.pause();
      syncPlayback();
    };
  }, [reduce]);

  if (reduce) {
    return <Image src={poster} alt={alt} fill sizes={sizes} className={cn("object-cover", className)} />;
  }

  return (
    <video
      ref={ref}
      className={cn("absolute inset-0 h-full w-full object-cover", className)}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      poster={near ? poster : undefined}
      aria-label={alt}
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}
