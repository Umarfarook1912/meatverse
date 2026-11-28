'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { reveal } from '@/components/motion/variants';
import { cn } from '@/lib/utils/cn';
import type { RevealProps } from '@/types/components';

export function Reveal({ children, className }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </motion.div>
  );
}
