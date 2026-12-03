'use client';

import { useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FloatingAlien } from '@/components/about/FloatingAlien';
import { SpeechBubble } from '@/components/about/SpeechBubble';
import { Steam } from '@/components/about/Steam';
import { easeOut } from '@/components/motion/variants';
import type { AboutStoryBeat } from '@/constants/about';
import { COPY } from '@/constants/copy';
import { cn } from '@/lib/utils/cn';
import { PageWidth } from '@/components/shared/PageWidth';

type StoryPanelProps = {
  beat: AboutStoryBeat;
  reverse?: boolean;
  steam?: boolean;
  alien?: 'left' | 'right';
  children?: ReactNode;
};

const HIDDEN_WIPE = 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)';
const FULL_WIPE = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

/** One comic chapter: a manga panel that slashes open, a bubble, narration and the About copy for that beat. */
export function StoryPanel({ beat, reverse = false, steam = false, alien, children }: StoryPanelProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const shown = Boolean(reduce || inView);

  return (
    <section className="relative py-14 md:py-24" aria-labelledby={`story-${beat.id}`}>
      <PageWidth className="grid items-center gap-8 md:grid-cols-[1.15fr_1fr] md:gap-12 lg:gap-16">
        <div ref={ref} className={cn('relative', reverse && 'md:order-2')}>
          <motion.div
            className="relative aspect-[4/3] overflow-hidden rounded-xl border-[3px] border-foreground bg-surface shadow-[8px_8px_0_0_var(--color-neon)]"
            initial={reduce ? false : { clipPath: HIDDEN_WIPE, rotate: -2 }}
            animate={shown ? { clipPath: FULL_WIPE, rotate: 0 } : undefined}
            transition={{ duration: 0.75, ease: easeOut }}
          >
            <motion.div className="absolute inset-x-0 -inset-y-8" style={{ y: reduce ? 0 : drift }}>
              <Image src={beat.panel} alt={beat.alt} fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </motion.div>
            {steam ? <Steam active={shown} /> : null}
            <span className={cn('absolute top-0 bg-foreground px-2.5 py-1 font-display text-sm font-black italic text-background md:text-base', reverse ? 'left-0' : 'right-0')}>
              {beat.number}
            </span>
          </motion.div>
          {/* md:contents keeps bubble and sprite as absolute children of the panel on desktop, unchanged. */}
          <div className="mt-4 flex items-end justify-between gap-3 md:mt-0 md:contents">
            <SpeechBubble
              text={beat.bubble}
              kind={beat.bubbleKind}
              show={shown}
              mobileTail="up"
              className={cn('z-10 max-md:max-w-[13rem]', 'md:absolute md:-top-6', reverse ? 'md:-right-4' : 'md:-left-4')}
            />
            {alien ? (
              <FloatingAlien
                from={alien}
                sizes="(min-width: 768px) 112px, 64px"
                className={cn(
                  'z-10 w-16 shrink-0 md:absolute md:-bottom-10 md:w-28',
                  alien === 'left' ? 'md:-left-6' : 'md:-right-6',
                )}
              />
            ) : null}
          </div>
        </div>
        <motion.div
          className={cn(reverse && 'md:order-1')}
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">
            {COPY.aboutChapter} {beat.number}
          </p>
          <h2 id={`story-${beat.id}`} className="mt-1 font-display text-4xl font-black uppercase italic leading-display md:text-6xl">
            {beat.title}
          </h2>
          <p className="mt-5 max-w-xl border-l-4 border-neon bg-surface/80 px-4 py-3 text-sm italic leading-relaxed text-foreground/90 md:text-base">
            {beat.narration}
          </p>
          {children ? <div className="mt-6">{children}</div> : null}
        </motion.div>
      </PageWidth>
    </section>
  );
}
