'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { easeOut, rise } from '@/components/motion/variants';
import { OrderButton } from '@/components/shared/OrderButton';
import { COPY } from '@/constants/copy';
import { cn } from '@/lib/utils/cn';

const lines = [
  { text: COPY.heroLine1, accent: false },
  { text: COPY.heroLine2, accent: true },
  { text: COPY.heroLine3, accent: false },
];

export function HeroCopy() {
  const reduce = useReducedMotion();

  return (
    <div className="max-w-xl">
      <motion.p
        className="text-xs font-semibold uppercase tracking-eyebrow text-lime"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {COPY.heroEyebrow}
      </motion.p>
      <h1 className="mt-4">
        {lines.map((line, index) => (
          <span key={line.text} className="block overflow-hidden">
            <motion.span
              className={cn(
                'block font-display text-5xl font-black uppercase italic leading-display sm:text-6xl lg:text-8xl',
                line.accent ? 'text-neon' : 'text-foreground',
              )}
              initial={reduce ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 * index, ease: easeOut }}
            >
              {line.text}
            </motion.span>
          </span>
        ))}
      </h1>
      <motion.p className="mt-6 max-w-xl text-sm leading-relaxed text-muted lg:text-base" variants={rise} initial={reduce ? false : 'hidden'} animate="show" transition={{ delay: 0.45 }}>
        {COPY.heroBody}
      </motion.p>
      <motion.div className="mt-8" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <OrderButton withChevron />
      </motion.div>
    </div>
  );
}
