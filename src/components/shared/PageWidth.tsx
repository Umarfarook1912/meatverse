import { cn } from '@/lib/utils/cn';
import type { PageWidthProps } from '@/types/components';

export function PageWidth({ children, className }: PageWidthProps) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-8', className)}>{children}</div>;
}
