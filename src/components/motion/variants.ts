import type { Variants } from 'framer-motion';

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

export const sheet: Variants = {
  hidden: { x: '100%' },
  show: { x: 0, transition: { duration: 0.25, ease: easeOut } },
  exit: { x: '100%', transition: { duration: 0.2, ease: easeOut } },
};
