import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { BackLinkProps } from '@/types/components';

export function BackLink({ href, label, className }: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'mb-6 inline-flex min-h-11 items-center gap-1 text-sm font-semibold uppercase tracking-button text-lime transition hover:text-foreground',
        className,
      )}
    >
      <ChevronLeft className="size-4" aria-hidden />
      {label}
    </Link>
  );
}
