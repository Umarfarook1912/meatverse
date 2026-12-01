'use client';

import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { cn } from '@/lib/utils/cn';

type LoaderLogoMarkProps = {
  className?: string;
};

/** Alien stays still. The Saturn ring spins in its own plane (shine travels; tilt does not). */
export function LoaderLogoMark({ className }: LoaderLogoMarkProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn('relative size-20 sm:size-28', className)} aria-hidden>
      <Image
        src={reduce ? ASSETS.brand.mark : ASSETS.brand.markSpin}
        alt=""
        fill
        priority
        unoptimized
        sizes="112px"
        className="object-contain"
      />
    </div>
  );
}
