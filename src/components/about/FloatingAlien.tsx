'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ABOUT_STORY_ASSETS } from '@/constants/about';
import { cn } from '@/lib/utils/cn';

type FloatingAlienProps = {
  className?: string;
  /** Slide in from this side as the block scrolls into view. */
  from?: 'left' | 'right' | 'none';
  sizes: string;
  priority?: boolean;
};

/** The chibi alien: slides with the scroll and bobs gently in place. Still when motion is reduced. */
export function FloatingAlien({ className, from = 'none', sizes, priority = false }: FloatingAlienProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const start = from === 'left' ? -80 : from === 'right' ? 80 : 0;
  const x = useTransform(scrollYProgress, [0, 1], [start, 0]);
  const tilt = useTransform(scrollYProgress, [0, 1], [from === 'left' ? -12 : from === 'right' ? 12 : 0, 0]);

  return (
    <motion.div ref={ref} className={cn('pointer-events-none', className)} style={reduce ? undefined : { x, rotate: tilt }} aria-hidden>
      <motion.div
        className="relative aspect-[305/480] w-full"
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Image src={ABOUT_STORY_ASSETS.alien} alt="" fill sizes={sizes} priority={priority} className="object-contain drop-shadow-[0_0_18px_rgba(140,222,31,0.45)]" />
      </motion.div>
    </motion.div>
  );
}
