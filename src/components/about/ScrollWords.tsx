'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';

type ScrollWordsProps = {
  text: string;
  className?: string;
};

type WordProps = {
  word: string;
  from: number;
  to: number;
  progress: MotionValue<number>;
  animate: boolean;
};

function Word({ word, from, to, progress, animate }: WordProps) {
  const opacity = useTransform(progress, [from, to], [0.14, 1]);

  return (
    <motion.span className="mr-[0.28em] inline-block" style={animate ? { opacity } : undefined}>
      {word}
    </motion.span>
  );
}

/** Words light up one by one as the line scrolls through the middle of the screen. */
export function ScrollWords({ text, className }: ScrollWordsProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={`${word}-${index}`}
          word={word}
          from={index / words.length}
          to={Math.min(1, (index + 1.6) / words.length)}
          progress={scrollYProgress}
          animate={!reduce}
        />
      ))}
    </p>
  );
}
