'use client';

import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';

export function FriesClip() {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <Image src={ASSETS.generated.fries} alt={COPY.friesAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
    );
  }

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      poster={ASSETS.generated.fries}
      aria-label={COPY.friesAlt}
    >
      <source src={ASSETS.generated.friesVideo} type="video/mp4" />
    </video>
  );
}
