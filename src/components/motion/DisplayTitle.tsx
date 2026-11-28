import { cn } from '@/lib/utils/cn';
import type { DisplayTitleProps } from '@/types/components';

const sizeClass = {
  hero: 'text-5xl sm:text-6xl lg:text-8xl',
  section: 'text-4xl md:text-6xl lg:text-6xl',
} as const;

export function DisplayTitle({ lines, size = 'section', as = 'h2' }: DisplayTitleProps) {
  const Tag = as;

  return (
    <Tag
      className={cn(
        'font-display font-black uppercase italic leading-display',
        sizeClass[size],
      )}
    >
      {lines.map((line) => (
        <span key={line.text} className={cn('block', line.accent ? 'text-neon' : 'text-foreground')}>
          {line.text}
        </span>
      ))}
    </Tag>
  );
}
