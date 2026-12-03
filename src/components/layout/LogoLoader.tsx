'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLoaderComplete } from '@/components/layout/LoaderProvider';
import { LoaderLogoMark } from '@/components/layout/LoaderLogoMark';
import { COPY } from '@/constants/copy';
import { LOADER_DURATION_MS, LOADER_FADE_MS } from '@/constants/loader';
import { SITE } from '@/constants/site';

export function LogoLoader() {
  const reduce = useReducedMotion();
  const complete = useLoaderComplete();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hold = reduce ? 400 : LOADER_DURATION_MS;
    // performance.now() counts from navigation start, so slow hydration on a phone does not add to the hold.
    const remaining = Math.max(0, hold - performance.now());
    const timer = window.setTimeout(() => setVisible(false), remaining);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  useEffect(() => {
    if (!visible) complete();
  }, [visible, complete]);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="logo-loader"
          className="animate-loader-out fixed inset-0 z-[110] flex flex-col items-center justify-center bg-background"
          role="status"
          aria-live="polite"
          aria-busy="true"
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : LOADER_FADE_MS / 1000, ease: 'easeOut' }}
        >
          <span className="sr-only">{COPY.logoLoading}</span>
          <div className="flex flex-col items-center gap-5">
            <LoaderLogoMark className="animate-logo-pulse" />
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
