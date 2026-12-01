'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { easeOut } from '@/components/motion/variants';
import { OrderButton } from '@/components/shared/OrderButton';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { SITE } from '@/constants/site';

/** Phone-only home hero. Hidden from md and up so tablet and desktop stay unchanged. */
export function MobileHero() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const play = reduce || ready;

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden md:hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={ASSETS.hero.scene}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-zoom object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-background/40" />
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-background via-background/80 to-transparent" />
      </div>

      <motion.div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 pt-3"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.7, delay: play ? 0.05 : 0, ease: easeOut }}
      >
        <div className="relative aspect-square w-full max-w-[22.5rem]">
          <div
            className="animate-glow absolute left-1/2 top-[48%] size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/30 blur-3xl"
            aria-hidden
          />
          <Image
            src={ASSETS.hero.burger}
            alt={COPY.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.75)]"
          />
        </div>
      </motion.div>

      <div className="relative z-10 shrink-0 px-4 pb-6 pt-1">
        <motion.h1
          className="font-display text-[clamp(2.75rem,12.5vw,3.4rem)] font-black uppercase italic leading-none tracking-tight text-foreground"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: easeOut }}
        >
          <span className="whitespace-nowrap">
            {SITE.nameUpper}
            <sup className="ml-0.5 text-[0.35em] font-bold not-italic">{'\u2122'}</sup>
          </span>
        </motion.h1>
        <motion.p
          className="mt-2 text-[0.65rem] font-semibold uppercase tracking-eyebrow text-foreground/75"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, delay: play ? 0.08 : 0 }}
        >
          {SITE.tagline}
        </motion.p>
        <motion.p
          className="mt-2.5 font-display text-[1.65rem] font-black uppercase italic leading-none text-neon glow-text"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, delay: play ? 0.14 : 0 }}
        >
          {COPY.heroProduct}
        </motion.p>
        <motion.span
          className="mt-3 block h-1.5 w-16 origin-left rounded-full bg-neon glow-neon"
          initial={reduce ? false : { scaleX: 0 }}
          animate={play ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.5, delay: play ? 0.2 : 0, ease: easeOut }}
          aria-hidden
        />
        <motion.p
          className="mt-3 max-w-md text-sm leading-snug text-foreground/85"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, delay: play ? 0.24 : 0 }}
        >
          {COPY.heroBody}
        </motion.p>
        <motion.div
          className="mt-5 [&>button]:min-h-12 [&>button]:w-full"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.45, delay: play ? 0.3 : 0 }}
        >
          <OrderButton withChevron size="lg" />
        </motion.div>
      </div>
    </section>
  );
}
