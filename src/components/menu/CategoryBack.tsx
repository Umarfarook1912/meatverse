'use client';

import { useSearchParams } from 'next/navigation';
import { BackLink } from '@/components/shared/BackLink';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';

export function CategoryBack() {
  const searchParams = useSearchParams();
  const fromCombos = searchParams.get('from') === 'combos';

  return (
    <BackLink
      href={fromCombos ? ROUTES.combos : ROUTES.menu}
      label={fromCombos ? COPY.backToCombos : COPY.backToMenu}
    />
  );
}
