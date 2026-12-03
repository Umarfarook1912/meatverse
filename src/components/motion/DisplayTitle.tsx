import { cn } from '@/lib/utils/cn';
import type { DisplayTitleProps } from '@/types/components';

export function DisplayTitle({ lines, as = 'h2', className }: DisplayTitleProps & { className?: string }) {
  const Tag = as;

  return (
    <Tag className={cn('font-display text-4xl font-black uppercase italic leading-display md:text-6xl lg:text-6xl', className)}>
      {lines.map((line) => (
        <span key={line.text} className={cn('block', line.accent ? 'text-neon' : 'text-foreground')}>
          {line.text}
        </span>
      ))}
    </Tag>
  );
}
