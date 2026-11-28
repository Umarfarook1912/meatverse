import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { COPY } from '@/constants/copy';
import { categoryPath } from '@/constants/routes';

const cards = [
  { slug: 'shawaya', name: 'Shawaya Chicken', body: COPY.shawayaBody },
  { slug: 'infused-shawaya', name: 'Infused Shawaya', body: COPY.infusedBody },
] as const;

export function ShawayaLine() {
  return (
    <section className="border-t border-line py-16 lg:py-24">
      <PageWidth>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.shawayaEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.shawayaTitle1, accent: false }, { text: COPY.shawayaTitle2, accent: true }]} />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <SurfaceCard key={card.slug} className="p-6">
              <Link href={categoryPath(card.slug)} className="block">
                <h3 className="font-display text-3xl font-black uppercase italic">{card.name}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted lg:text-base">{card.body}</p>
              </Link>
            </SurfaceCard>
          ))}
        </div>
      </PageWidth>
    </section>
  );
}
