import { useId } from 'react';

type OrbitRingProps = {
  layer: 'back' | 'front';
};

/** Tilted neon ellipse. The back half sits behind the burger and the front half crosses over it. */
export function OrbitRing({ layer }: OrbitRingProps) {
  const instanceId = useId().replace(/:/g, '');
  const id = {
    clip: `orbit-clip-${instanceId}-${layer}`,
    glow: `orbit-glow-${instanceId}-${layer}`,
  };
  const clipY = layer === 'back' ? 0 : 200;

  return (
    <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-neon" aria-hidden>
      <defs>
        <clipPath id={id.clip}>
          <rect x="-40" y={clipY} width="480" height="200" />
        </clipPath>
        <filter id={id.glow} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g transform="rotate(-24 200 200)">
        <g clipPath={`url(#${id.clip})`} filter={`url(#${id.glow})`}>
          <ellipse cx="200" cy="200" rx="192" ry="66" fill="none" stroke="currentColor" strokeWidth="3" />
          <ellipse
            cx="200"
            cy="200"
            rx="192"
            ry="66"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="90 410"
            className="animate-orbit"
          />
        </g>
      </g>
    </svg>
  );
}
