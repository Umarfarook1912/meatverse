import Image from 'next/image';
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
    <SurfaceCard className="group flex flex-col overflow-hidden">
      <Link href={categoryPath(category.slug)} className="block flex-1">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={category.photo}
            alt={`${category.name}, Meatverse`}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" aria-hidden />
        </div>
        <div className="px-5 pt-2">
          <h2 className="font-display text-3xl font-black uppercase italic leading-display">{category.name}</h2>
          <p className="mt-2 text-sm text-muted">{category.hook}</p>
          <p className="mt-4 font-display text-2xl font-bold text-lime">
            {COPY.fromPrice} {formatPrice(fromPrice(category))}
          </p>
        </div>
      </Link>
      <div className="px-5 pb-3">
        <PosterLightbox src={category.menuImage} alt={boardAlt} label={COPY.viewBoard} />
      </div>
    </SurfaceCard>
  );
}
