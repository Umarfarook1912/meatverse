'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { easeOut, rise } from '@/components/motion/variants';
import { OrderButton } from '@/components/shared/OrderButton';
import { COPY } from '@/constants/copy';
import { SITE } from '@/constants/site';

const letters = SITE.nameUpper.split('');

export function HeroCopy() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const play = reduce || ready;

  return (
    <div className="relative z-10 min-w-0 max-w-2xl">
      <h1 className="flex flex-col gap-3 md:gap-4">
        <motion.span
          className="inline-flex"
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
         
        </motion.span>
        <span className="flex flex-wrap items-start pr-3" aria-label={SITE.nameUpper}>
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              aria-hidden
              className="font-display text-[clamp(2.5rem,6.2vw,5.75rem)] font-black uppercase italic leading-none text-foreground"
              initial={reduce ? false : { opacity: 0, y: 36 }}
              animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
              transition={{ duration: 0.55, delay: play ? 0.08 + index * 0.05 : 0, ease: easeOut }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.sup
            aria-hidden
            className="ml-1 mt-2 text-[0.35em] font-bold not-italic md:mt-3"
            initial={reduce ? false : { opacity: 0 }}
            animate={play ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, delay: play ? 0.08 + letters.length * 0.05 : 0 }}
          >
            {'\u2122'}
          </motion.sup>
        </span>
      </h1>
      <motion.p
        className="mt-3 text-sm font-semibold uppercase tracking-eyebrow text-foreground/75 md:mt-4 md:text-base"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.5, delay: play ? 0.55 : 0 }}
      >
        {SITE.tagline}
      </motion.p>
      <motion.p
        className="mt-5 font-display text-2xl font-black uppercase italic text-neon glow-text md:mt-6 md:text-3xl lg:text-4xl"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.5, delay: play ? 0.65 : 0 }}
      >
        {COPY.heroProduct}
      </motion.p>
      <motion.span
        className="mt-5 block h-1.5 w-20 origin-left rounded-full bg-neon glow-neon"
        initial={reduce ? false : { scaleX: 0 }}
        animate={play ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.6, delay: play ? 0.7 : 0, ease: easeOut }}
        aria-hidden
      />
      <motion.p
        className="mt-6 max-w-md text-sm leading-relaxed text-foreground/85 md:text-lg lg:text-lg"
        variants={rise}
        initial={reduce ? false : 'hidden'}
        animate={play ? 'show' : 'hidden'}
        transition={{ delay: play ? 0.75 : 0 }}
      >
        {COPY.heroBody}
      </motion.p>
      <motion.div
        className="mt-8"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ delay: play ? 0.85 : 0 }}
      >
        <OrderButton withChevron size="lg" />
      </motion.div>
    </div>
  );
}
