import { LoopVideo } from '@/components/shared/LoopVideo';
import { cn } from '@/lib/utils/cn';
import type { ClipTileProps } from '@/types/components';

export function ClipTile({ clip, label, alt, sizes, className, children }: ClipTileProps) {
  return (
    <figure
      className={cn(
        'group relative isolate overflow-hidden rounded-2xl border border-neon/25 bg-surface max-md:transform-gpu md:transition md:duration-300 md:hover:border-neon/70 md:hover:glow-neon',
        className,
      )}
    >
      <LoopVideo video={clip.video} poster={clip.poster} alt={alt} sizes={sizes} className="md:transition md:duration-700 md:group-hover:scale-105" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/90 via-background/10 to-transparent" aria-hidden />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-background/75 px-3 py-1 text-xs font-bold uppercase tracking-button text-foreground md:backdrop-blur">
          <span className="size-1.5 rounded-full bg-neon animate-glow" aria-hidden />
          {label}
        </span>
        {children}
      </figcaption>
    </figure>
  );
}
