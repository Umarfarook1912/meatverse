'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { BubbleKind } from '@/constants/about';
import { cn } from '@/lib/utils/cn';

type SpeechBubbleProps = {
  text: string;
  kind: BubbleKind;
  show: boolean;
  className?: string;
  /** Below md, point the tail this way. Desktop always points down, unchanged. */
  mobileTail?: 'up' | 'down';
};

const SHAPE: Record<BubbleKind, string> = {
  speech: 'rounded-[1.6rem] border-background bg-foreground text-background',
  thought: 'rounded-[2rem] border-dashed border-background bg-foreground text-background italic',
  shout: 'rounded-md border-neon bg-neon text-foreground -rotate-2 glow-neon',
};

/** Manga bubble that pops in once its panel is on screen. */
export function SpeechBubble({ text, kind, show, className, mobileTail = 'down' }: SpeechBubbleProps) {
  const reduce = useReducedMotion();
  const mobileUp = mobileTail === 'up';
  const fill = kind === 'shout' ? 'border-neon bg-neon' : 'border-background bg-foreground';

  return (
    <motion.p
      className={cn(
        'relative max-w-[15rem] border-2 px-4 py-2.5 font-display text-lg font-black uppercase leading-tight shadow-[4px_4px_0_0_rgba(0,0,0,0.85)] md:max-w-xs md:text-2xl',
        SHAPE[kind],
        className,
      )}
      initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -8 }}
      animate={reduce || show ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
      transition={{ type: 'spring', stiffness: 380, damping: 18, delay: reduce ? 0 : 0.45 }}
    >
      {text}
      {kind === 'thought' ? (
        <>
          {mobileUp ? (
            <span className="absolute -top-5 left-8 flex items-start gap-1 md:hidden" aria-hidden>
              <span className="size-2 rounded-full bg-foreground" />
              <span className="size-3 rounded-full bg-foreground" />
            </span>
          ) : null}
          <span
            className={cn('absolute -bottom-5 left-8 items-end gap-1', mobileUp ? 'hidden md:flex' : 'flex')}
            aria-hidden
          >
            <span className="size-3 rounded-full bg-foreground" />
            <span className="size-2 rounded-full bg-foreground" />
          </span>
        </>
      ) : (
        <>
          {mobileUp ? (
            <span className={cn('absolute -top-2.5 left-8 size-5 rotate-45 border-t-2 border-l-2 md:hidden', fill)} aria-hidden />
          ) : null}
          <span
            className={cn(
              'absolute -bottom-3 left-8 size-5 rotate-45 border-b-2 border-r-2',
              fill,
              mobileUp && 'hidden md:block',
            )}
            aria-hidden
          />
        </>
      )}
    </motion.p>
  );
}
