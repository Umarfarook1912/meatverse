'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import type { LoopVideoProps } from '@/types/components';

const PHONE_QUERY = '(max-width: 767px)';
const SHOW_RATIO = 0.2;
/** A phone clip stays playing until it has mostly left the screen, so a neighbour cannot freeze it mid-view. */
const PHONE_HOLD_RATIO = 0.65;
const PHONE_MAX_PLAYING = 2;
const SWITCH_MS = 180;

/** Latest visible share of each mounted clip. Shared so phones can cap how many play at once. */
const ratios = new Map<HTMLVideoElement, number>();
let observer: IntersectionObserver | null = null;
let hiddenListener = false;
let switchTimer: number | null = null;

function applyPlayback() {
  const phone = window.matchMedia(PHONE_QUERY).matches;
  if (document.hidden) {
    for (const element of ratios.keys()) {
      if (!element.paused) element.pause();
    }
    return;
  }

  const ranked = [...ratios].sort((a, b) => b[1] - a[1]);
  const allowed = new Set<HTMLVideoElement>();

  if (!phone) {
    for (const [element, ratio] of ranked) {
      if (ratio >= SHOW_RATIO) allowed.add(element);
    }
  } else {
    for (const [element, ratio] of ranked) {
      if (ratio >= PHONE_HOLD_RATIO) allowed.add(element);
    }
    for (const [element, ratio] of ranked) {
      if (allowed.size >= PHONE_MAX_PLAYING) break;
      if (ratio >= SHOW_RATIO) allowed.add(element);
    }
  }

  for (const element of ratios.keys()) {
    if (allowed.has(element)) {
      element.play().catch(() => undefined);
    } else if (!element.paused) {
      element.pause();
    }
  }
}

function syncPlayback(immediate = false) {
  const phone = typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches;
  if (immediate || !phone) {
    if (switchTimer != null) {
      window.clearTimeout(switchTimer);
      switchTimer = null;
    }
    applyPlayback();
    return;
  }
  if (switchTimer != null) return;
  switchTimer = window.setTimeout(() => {
    switchTimer = null;
    applyPlayback();
  }, SWITCH_MS);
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
      { threshold: [0, 0.15, 0.2, 0.4, 0.6, 0.8, 1] },
    );
  }
  if (!hiddenListener) {
    hiddenListener = true;
    document.addEventListener('visibilitychange', () => syncPlayback(true));
  }
  return observer;
}

/** Muted looping clip that only loads and plays while it is on screen. Phones keep on-screen clips playing. */
export function LoopVideo({ video, poster, alt, sizes, className }: LoopVideoProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);

  /** Poster and bytes start when the clip is close, so they do not compete with the hero on load. */
  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          if (element.readyState === 0) {
            element.preload = 'auto';
            element.load();
          }
          nearObserver.disconnect();
        }
      },
      { rootMargin: '800px' },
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
      syncPlayback(true);
    };
  }, [reduce]);

  if (reduce) {
    return <Image src={poster} alt={alt} fill sizes={sizes} className={cn("object-cover", className)} />;
  }

  return (
    <>
      {near && !hasFrame ? (
        <Image
          src={poster}
          alt=""
          fill
          sizes={sizes}
          aria-hidden
          draggable={false}
          className={cn('object-cover', className)}
        />
      ) : null}
      <video
        ref={ref}
        className={cn('absolute inset-0 h-full w-full object-cover max-md:translate-z-0 max-md:[backface-visibility:hidden]', className)}
        muted
        loop
        playsInline
        preload={near ? 'auto' : 'none'}
        disablePictureInPicture
        disableRemotePlayback
        aria-label={alt}
        onLoadedData={() => setHasFrame(true)}
      >
        <source src={video} type="video/mp4" />
      </video>
    </>
  );
}
