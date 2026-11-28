'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import type { LoopVideoProps } from '@/types/components';

/** Muted looping clip that only loads and plays while it is on screen. */
export function LoopVideo({ video, poster, alt, sizes }: LoopVideoProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.play().catch(() => undefined);
        } else {
          element.pause();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduce]);

  if (reduce) {
    return <Image src={poster} alt={alt} fill sizes={sizes} className="object-cover" />;
  }

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={alt}
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}
