import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';
import { MENU } from '@/data/menu';
import { formatPrice } from '@/lib/menu/format-price';
import { fromPrice } from '@/lib/menu/queries';

export function CategoryGrid() {
  return (
    <section className="py-16 lg:py-24">
      <PageWidth>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.categoriesEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.categoriesTitle1, accent: false }, { text: COPY.categoriesTitle2, accent: true }]} />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MENU.map((category) => (
            <SurfaceCard key={category.slug} className="p-5">
              <Link href={categoryPath(category.slug)} className="block min-h-11">
                <h3 className="font-display text-3xl font-black uppercase italic leading-display">{category.name}</h3>
                <p className="mt-2 text-sm text-muted">{category.hook}</p>
                <p className="mt-4 font-display text-2xl font-bold text-lime">
                  {COPY.fromPrice} {formatPrice(fromPrice(category))}
                </p>
              </Link>
            </SurfaceCard>
          ))}
        </div>
      </PageWidth>
    </section>
  );
}
