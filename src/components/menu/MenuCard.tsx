import Link from 'next/link';
import { PosterLightbox } from '@/components/menu/PosterLightbox';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';
import { formatPrice } from '@/lib/menu/format-price';
import { fromPrice } from '@/lib/menu/queries';
import type { MenuCardProps } from '@/types/components';

export function MenuCard({ category }: MenuCardProps) {
  const boardAlt = `${category.name} menu board, Meatverse`;

  return (
    <SurfaceCard className="flex flex-col p-5">
      <Link href={categoryPath(category.slug)} className="block flex-1">
        <h2 className="font-display text-3xl font-black uppercase italic leading-display">{category.name}</h2>
        <p className="mt-2 text-sm text-muted">{category.hook}</p>
        <p className="mt-4 font-display text-2xl font-bold text-lime">
          {COPY.fromPrice} {formatPrice(fromPrice(category))}
        </p>
      </Link>
      <PosterLightbox src={category.menuImage} alt={boardAlt} label={COPY.viewBoard} />
    </SurfaceCard>
  );
}
