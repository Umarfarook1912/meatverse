'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { LOADER_DURATION_MS } from '@/constants/loader';
import { cn } from '@/lib/utils/cn';

type LoaderLogoMarkProps = {
  className?: string;
};

/** Brand alien with a separate orbit ring that spins for the splash duration. */
export function LoaderLogoMark({ className }: LoaderLogoMarkProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn('relative size-24 text-lime sm:size-32', className)}>
      <svg viewBox="0 0 100 100" className="size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="loader-alien-fill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#b6f24a" />
            <stop offset="100%" stopColor="currentColor" />
          </linearGradient>
          <filter id="loader-ring-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orbit ring — rotates for the full loader hold */}
        <motion.g
          style={{ transformOrigin: '50px 52px' }}
          initial={false}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{
            duration: LOADER_DURATION_MS / 1000,
            ease: 'linear',
            repeat: 0,
          }}
          filter="url(#loader-ring-glow)"
        >
          <ellipse
            cx="50"
            cy="52"
            rx="44"
            ry="15"
            transform="rotate(-28 50 52)"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
          <ellipse
            cx="50"
            cy="52"
            rx="44"
            ry="15"
            transform="rotate(-28 50 52)"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="16 84"
          />
        </motion.g>

        {/* Alien head — stays still */}
        <g fill="url(#loader-alien-fill)">
          <path d="M50 10c-18.5 0-32 16.2-32 36.5 0 14.8 7.4 27.2 18.2 33.4 2.4 1.4 5 2.6 7.8 3.5v4.2c0 1.4 1.6 2.2 2.8 1.4L50 86.2l3.2 2.8c1.2.8 2.8 0 2.8-1.4v-4.2c2.8-.9 5.4-2.1 7.8-3.5C74.6 73.7 82 61.3 82 46.5 82 26.2 68.5 10 50 10Z" />
        </g>
        <g fill="#000000">
          <ellipse cx="36.5" cy="44" rx="9.5" ry="12" transform="rotate(-18 36.5 44)" />
          <ellipse cx="63.5" cy="44" rx="9.5" ry="12" transform="rotate(18 63.5 44)" />
          <circle cx="46.5" cy="62" r="1.4" />
          <circle cx="53.5" cy="62" r="1.4" />
        </g>
      </svg>
    </div>
  );
}
