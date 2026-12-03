import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { ClipTile } from '@/components/shared/ClipTile';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';

const cards = [
  { slug: 'shawaya', name: 'Shawaya Chicken', body: COPY.shawayaBody, photo: ASSETS.photos.shawaya },
  { slug: 'infused-shawaya', name: 'Infused Shawaya', body: COPY.infusedBody, photo: ASSETS.photos.infusedShawaya },
] as const;

export function ShawayaLine() {
  return (
    <section className="border-t border-line py-12 md:py-24 lg:py-24">
      <PageWidth>
        <RevealGroup>
          <RevealItem>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.shawayaEyebrow}</p>
            <DisplayTitle lines={[{ text: COPY.shawayaTitle1, accent: false }, { text: COPY.shawayaTitle2, accent: true }]} />
          </RevealItem>
        </RevealGroup>
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
          <RevealGroup>
            <RevealItem className="h-full">
              <ClipTile
                clip={ASSETS.clips.shawaya}
                label={COPY.shawayaLabel}
                alt={`${COPY.shawayaLabel}, Meatverse`}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[16/10] h-full w-full md:aspect-auto md:min-h-80"
              />
            </RevealItem>
          </RevealGroup>
          <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-1 md:gap-5">
            {cards.map((card) => (
              <RevealItem key={card.slug} className="h-full">
                <Link
                  href={categoryPath(card.slug)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-neon/60 hover:glow-neon md:grid md:grid-cols-[2fr_3fr]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-36">
                    <Image
                      src={card.photo}
                      alt={`${card.name}, Meatverse`}
                      fill
                      sizes="(min-width: 768px) 20vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-3 md:p-6">
                    <h3 className="font-display text-base font-black uppercase italic leading-display md:text-3xl">{card.name}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted md:mt-3 md:line-clamp-none md:text-base">{card.body}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-button text-neon md:mt-4 md:text-sm">
                      {COPY.viewMenu}
                      <ChevronRight className="size-3.5 transition group-hover:translate-x-1 md:size-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </PageWidth>
    </section>
  );
}
