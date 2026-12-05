'use client';

import { Navigation } from 'lucide-react';
import posthog from 'posthog-js';
import { LazyMapFrame } from '@/components/contact/LazyMapFrame';
import { COPY } from '@/constants/copy';
import { CONTACT, MAP_EMBED_SRC } from '@/constants/site';
import { cn } from '@/lib/utils/cn';

type StoreMapProps = {
  className?: string;
  mapClassName?: string;
  showDirections?: boolean;
};

export function StoreMap({ className, mapClassName, showDirections = true }: StoreMapProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-neon/40 bg-surface shadow-[0_0_40px_rgba(255,43,43,0.14)]',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-neon to-transparent" aria-hidden />
      <LazyMapFrame
        title={COPY.mapTitle}
        src={MAP_EMBED_SRC}
        className={cn('h-[280px] w-full grayscale-[25%] contrast-110 md:h-[450px] lg:h-[450px]', mapClassName)}
      />
      {showDirections ? (
        <a
          href={CONTACT.addressHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => posthog.capture('directions_requested')}
          className="absolute bottom-4 right-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-neon/70 bg-background/85 px-4 text-xs font-bold uppercase tracking-button backdrop-blur-sm transition hover:bg-neon-deep"
        >
          <Navigation className="size-4" aria-hidden />
          {COPY.getDirections}
        </a>
      ) : null}
    </div>
  );
}
