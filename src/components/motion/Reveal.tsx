'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { revealGroup, revealItem } from '@/components/motion/variants';
import { cn } from '@/lib/utils/cn';
import type { RevealGroupProps } from '@/types/components';

function useScrollPlay() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const play = Boolean(reduce || (ready && inView));
  return { reduce, ref, play };
}

export function RevealGroup({ children, className }: RevealGroupProps) {
  const { reduce, ref, play } = useScrollPlay();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={revealGroup}
      initial="hidden"
      animate={play ? 'show' : 'hidden'}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: RevealGroupProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={cn(className)} variants={revealItem}>
      {children}
    </motion.div>
  );
}
