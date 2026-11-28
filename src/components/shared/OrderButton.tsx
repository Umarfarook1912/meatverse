import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ORDER_LABEL } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils/cn';
import type { OrderButtonProps } from '@/types/components';

export function OrderButton({ withChevron = false }: OrderButtonProps) {
  return (
    <Link
      href={ROUTES.contact}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button text-foreground glow-neon transition hover:bg-neon',
      )}
    >
      {ORDER_LABEL}
      {withChevron ? <ChevronRight className="size-4" aria-hidden /> : null}
    </Link>
  );
}
