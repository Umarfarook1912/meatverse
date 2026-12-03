'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { OrbitRing } from '@/components/home/OrbitRing';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';

const crumbs = [
  { top: '8%', left: '30%', size: 14, delay: '0s' },
  { top: '14%', left: '44%', size: 8, delay: '1.2s' },
  { top: '4%', left: '58%', size: 10, delay: '2.4s' },
  { top: '22%', left: '18%', size: 9, delay: '0.6s' },
  { top: '30%', left: '88%', size: 12, delay: '1.8s' },
  { top: '52%', left: '92%', size: 8, delay: '3s' },
  { top: '74%', left: '84%', size: 10, delay: '0.9s' },
  { top: '78%', left: '14%', size: 7, delay: '2.1s' },
  { top: '60%', left: '6%', size: 11, delay: '1.5s' },
  { top: '86%', left: '62%', size: 9, delay: '2.7s' },
] as const;

const enter = { '--rise-y': '0px', '--rise-scale': '0.9', '--rise-dur': '0.9s', '--rise-delay': '0.2s' } as CSSProperties;

export function HeroStage({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`hero-rise ${inView ? '' : 'anim-paused '}relative mx-auto aspect-square w-full ${className ?? 'max-w-[16.5rem]'} md:max-w-none lg:max-w-none`}
      style={enter}
    >
      <div className="animate-glow absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/25 blur-3xl" aria-hidden />
      <OrbitRing layer="back" />
      <div className="animate-float absolute inset-x-[11%] inset-y-[16%]">
        <Image
          src={ASSETS.hero.burger}
          alt={COPY.heroImageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.75)]"
        />
      </div>
      <OrbitRing layer="front" />
      {crumbs.map((crumb) => (
        <span
          key={`${crumb.top}-${crumb.left}`}
          className="animate-crumb absolute rounded-[42%_58%_50%_50%] bg-crumb shadow-[inset_-2px_-2px_0_rgba(0,0,0,0.25)]"
          style={{ top: crumb.top, left: crumb.left, width: crumb.size, height: crumb.size, animationDelay: crumb.delay }}
          aria-hidden
        />
      ))}
      <div className="animate-glow absolute bottom-[9%] left-1/2 h-5 w-1/2 -translate-x-1/2 rounded-[50%] bg-neon/40 blur-xl" aria-hidden />
    </div>
  );
}
