import { cn } from '@/lib/utils/cn';
import type { SurfaceCardProps } from '@/types/components';

export function SurfaceCard({ children, className }: SurfaceCardProps) {
  return (
    <article
      className={cn(
        'rounded-2xl border border-lime/25 bg-surface transition duration-300 hover:-translate-y-1 hover:border-lime hover:bg-surface-raised',
        className,
      )}
    >
      {children}
    </article>
  );
}
