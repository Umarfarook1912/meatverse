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
    <div className="relative z-10 max-w-xl">
      <motion.p
        className="text-xs font-semibold uppercase tracking-[0.55em] text-foreground/80 sm:text-sm"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {COPY.heroEyebrow}
      </motion.p>
      <h1 className="mt-4">
        {lines.map((line, index) => (
          <span key={line.text} className="block overflow-hidden pr-4">
            <motion.span
              className={cn(
                'block font-display text-6xl font-black uppercase italic leading-display sm:text-7xl lg:text-8xl xl:text-[8.5rem]',
                line.accent ? 'text-neon glow-text' : 'text-foreground',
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
      <motion.span
        className="mt-5 block h-1.5 w-20 origin-left rounded-full bg-neon glow-neon"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.4, ease: easeOut }}
        aria-hidden
      />
      <motion.p
        className="mt-6 max-w-md text-base leading-relaxed text-foreground/85 lg:text-lg"
        variants={rise}
        initial={reduce ? false : 'hidden'}
        animate="show"
        transition={{ delay: 0.45 }}
      >
        {COPY.heroBody}
      </motion.p>
      <motion.div className="mt-8" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <OrderButton withChevron size="lg" />
      </motion.div>
    </div>
  );
}
