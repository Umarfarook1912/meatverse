import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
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
    <section className="border-t border-line py-16 lg:py-24">
      <PageWidth>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.shawayaEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.shawayaTitle1, accent: false }, { text: COPY.shawayaTitle2, accent: true }]} />
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <ClipTile
              clip={ASSETS.clips.shawaya}
              label={COPY.shawayaLabel}
              alt={`${COPY.shawayaLabel}, Meatverse`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] h-full w-full"
            />
          </Reveal>
          <div className="grid gap-5">
            {cards.map((card) => (
              <Reveal key={card.slug}>
                <Link
                  href={categoryPath(card.slug)}
                  className="group grid h-full overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-neon/60 hover:glow-neon sm:grid-cols-[2fr_3fr]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
                    <Image
                      src={card.photo}
                      alt={`${card.name}, Meatverse`}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6">
                    <h3 className="font-display text-3xl font-black uppercase italic leading-display">{card.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted lg:text-base">{card.body}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase tracking-button text-neon">
                      {COPY.viewMenu}
                      <ChevronRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </PageWidth>
    </section>
  );
}
