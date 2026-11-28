import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';
import { MENU } from '@/data/menu';
import { formatPrice } from '@/lib/menu/format-price';
import { fromPrice } from '@/lib/menu/queries';

export function CategoryGrid() {
  return (
    <section className="relative border-t border-line py-16 lg:py-24">
      <PageWidth>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.categoriesEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.categoriesTitle1, accent: false }, { text: COPY.categoriesTitle2, accent: true }]} />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MENU.map((category) => (
            <Reveal key={category.slug}>
              <Link
                href={categoryPath(category.slug)}
                className="group block h-full overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-neon/60 hover:glow-neon"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.photo}
                    alt={`${category.name}, Meatverse`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-transparent" aria-hidden />
                  <span className="absolute right-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-bold uppercase tracking-button backdrop-blur">
                    {COPY.fromPrice} <span className="text-neon">{formatPrice(fromPrice(category))}</span>
                  </span>
                </div>
                <div className="p-5 pt-2">
                  <h3 className="font-display text-3xl font-black uppercase italic leading-display">{category.name}</h3>
                  <p className="mt-2 text-sm text-muted">{category.hook}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-button text-neon">
                    {COPY.viewMenu}
                    <ChevronRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </PageWidth>
    </section>
  );
}
