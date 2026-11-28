import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ORDER_LABEL } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils/cn';
import type { OrderButtonProps } from '@/types/components';

export function OrderButton({ withChevron = false, variant = 'solid', size = 'md' }: OrderButtonProps) {
  return (
    <Link
      href={ROUTES.contact}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold uppercase tracking-button text-foreground transition duration-300',
        size === 'lg' ? 'min-h-14 px-8 text-base' : 'px-4 text-xs sm:px-5 sm:text-sm',
        variant === 'solid'
          ? 'bg-neon-deep glow-neon hover:-translate-y-0.5 hover:bg-neon'
          : 'neon-outline bg-background/60 hover:bg-neon-deep',
      )}
    >
      {ORDER_LABEL}
      {withChevron ? <ChevronRight className="size-4" aria-hidden /> : null}
    </Link>
  );
}
