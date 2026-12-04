import Image from 'next/image';
import Link from 'next/link';
import { PosterLightbox } from '@/components/menu/PosterLightbox';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';
import { formatPrice } from '@/lib/menu/format-price';
import { fromPrice } from '@/lib/menu/queries';
import { categoryAlt } from '@/lib/seo/category-seo';
import { cn } from '@/lib/utils/cn';
import type { MenuCardProps } from '@/types/components';

export function MenuCard({ category, compact = false }: MenuCardProps) {
  const boardAlt = `${category.name} menu board, Meatverse`;

  return (
    <SurfaceCard className="group flex h-full flex-col overflow-hidden">
      <Link href={categoryPath(category.slug)} className="block flex-1">
        <div className={cn('relative overflow-hidden', compact ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[16/10]')}>
          <Image
            src={category.photo}
            alt={categoryAlt(category)}
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" aria-hidden />
        </div>
        <div className={cn(compact ? 'px-3 pt-2 md:px-4' : 'px-5 pt-2')}>
          <h2
            className={cn(
              'font-display font-black uppercase italic leading-display',
              compact ? 'text-lg md:text-xl xl:text-2xl' : 'text-3xl',
            )}
          >
            {category.name}
          </h2>
          <p className={cn('mt-2 text-sm text-muted', compact && 'hidden lg:block')}>{category.hook}</p>
          <p
            className={cn(
              'font-display font-bold text-lime',
              compact ? 'mt-2 text-base md:mt-3 md:text-xl' : 'mt-4 text-2xl',
            )}
          >
            {COPY.fromPrice} {formatPrice(fromPrice(category))}
          </p>
        </div>
      </Link>
      <div className={cn(compact ? 'hidden px-4 pb-3 md:block' : 'px-5 pb-3')}>
        <PosterLightbox src={category.menuImage} alt={boardAlt} label={COPY.viewBoard} />
      </div>
    </SurfaceCard>
  );
}
