'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { reveal, revealGroup, revealItem } from '@/components/motion/variants';
import { cn } from '@/lib/utils/cn';
import type { RevealGroupProps, RevealProps } from '@/types/components';

function useScrollPlay() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const play = Boolean(reduce || (ready && inView));
  return { reduce, ref, play };
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const { reduce, ref, play } = useScrollPlay();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={reveal}
      initial="hidden"
      animate={play ? 'show' : 'hidden'}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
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
