'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLoaderComplete } from '@/components/layout/LoaderProvider';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { LOADER_DURATION_MS, LOADER_FADE_MS } from '@/constants/loader';
import { SITE } from '@/constants/site';

export function LogoLoader() {
  const reduce = useReducedMotion();
  const complete = useLoaderComplete();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hold = reduce ? 400 : LOADER_DURATION_MS;
    const timer = window.setTimeout(() => setVisible(false), hold);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence onExitComplete={complete}>
      {visible ? (
        <motion.div
          key="logo-loader"
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-background"
          role="status"
          aria-live="polite"
          aria-busy="true"
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : LOADER_FADE_MS / 1000, ease: 'easeOut' }}
        >
          <span className="sr-only">{COPY.logoLoading}</span>
          <div className="flex flex-col items-center gap-5">
            <Image
              src={ASSETS.brand.mark}
              alt=""
              width={112}
              height={112}
              priority
              className="size-20 animate-logo-pulse sm:size-28"
            />
            <p className="font-display text-3xl font-black uppercase tracking-wide text-foreground sm:text-5xl">
              {SITE.nameUpper}
              <sup className="ml-0.5 text-[0.45em] font-bold">{'\u2122'}</sup>
            </p>
            <span className="h-1 w-16 origin-center rounded-full bg-neon glow-neon animate-logo-bar" aria-hidden />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
