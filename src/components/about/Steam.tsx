'use client';

import { motion, useReducedMotion } from 'framer-motion';

const WISPS = [
  { left: '22%', delay: 0, size: 'size-16 md:size-24' },
  { left: '48%', delay: 0.9, size: 'size-20 md:size-28' },
  { left: '70%', delay: 1.7, size: 'size-14 md:size-20' },
] as const;

/** Soft steam puffs that rise over a panel while it is on screen. Off when motion is reduced. */
export function Steam({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const run = active && !reduce;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {WISPS.map((wisp) => (
        <motion.span
          key={wisp.left}
          className={`absolute bottom-[18%] rounded-full bg-white/35 blur-xl ${wisp.size}`}
          style={{ left: wisp.left }}
          initial={{ opacity: 0, y: 0, scale: 0.6 }}
          animate={run ? { opacity: [0, 0.75, 0], y: [0, -140], scale: [0.6, 1.4] } : { opacity: 0 }}
          transition={run ? { duration: 3.2, delay: wisp.delay, repeat: Infinity, ease: 'easeOut' } : { duration: 0.2 }}
        />
      ))}
    </div>
  );
}
