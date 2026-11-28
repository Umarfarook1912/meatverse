import Image from 'next/image';
import { HERO_IMAGE } from '@/constants/assets';
import { COPY } from '@/constants/copy';

export function HeroStage() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-xl">
      <div className="pointer-events-none absolute inset-x-8 top-16 h-px bg-lime/80 animate-bar" aria-hidden />
      <div className="pointer-events-none absolute inset-x-12 top-1/3 h-px bg-neon/70 animate-bar" aria-hidden />
      <div className="animate-float relative h-full">
        <Image
          src={HERO_IMAGE}
          alt={COPY.heroImageAlt}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-contain object-center"
        />
      </div>
      <div className="pointer-events-none absolute inset-[8%] text-neon animate-ring" aria-hidden>
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <ellipse
            cx="100"
            cy="100"
            rx="86"
            ry="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(-18 100 100)"
          />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-[4%] text-lime animate-ring" aria-hidden>
        <svg viewBox="0 0 200 200" className="h-full w-full opacity-80">
          <ellipse
            cx="100"
            cy="100"
            rx="70"
            ry="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            transform="rotate(24 100 100)"
          />
        </svg>
      </div>
    </div>
  );
}
