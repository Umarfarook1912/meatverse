'use client';

import { useRef } from 'react';
import { Flame } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { easeOut } from '@/components/motion/variants';
import { COPY, MARQUEE_ITEMS } from '@/constants/copy';
import { cn } from '@/lib/utils/cn';

export function Marquee() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const play = Boolean(reduce || (ready && inView));
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <motion.section
      ref={ref}
      aria-label={COPY.signatureEyebrow}
      className="relative overflow-hidden border-y border-neon/30 bg-neon-deep/10 py-4"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: easeOut }}
    >
      <ul className={cn('flex w-max items-center', play && 'animate-marquee')}>
        {loop.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= MARQUEE_ITEMS.length ? true : undefined}
            className="flex items-center gap-6 pr-6 font-display text-xl font-black uppercase italic tracking-wide sm:text-2xl"
          >
            {item}
            <Flame className="size-5 text-neon" aria-hidden />
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
