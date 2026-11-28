import Image from 'next/image';
import { FriesClip } from '@/components/home/FriesClip';
import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';

const stills = [
  { src: ASSETS.generated.crunchyChicken, alt: COPY.crunchyAlt, label: COPY.crunchyLabel },
  { src: ASSETS.generated.wings, alt: COPY.wingsAlt, label: COPY.wingsLabel },
] as const;

export function CrunchGallery() {
  return (
    <section className="border-t border-line py-16 lg:py-24">
      <PageWidth>
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.crunchEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.crunchTitle1, accent: false }, { text: COPY.crunchTitle2, accent: true }]} />
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <figure className="relative aspect-video overflow-hidden rounded-2xl border border-lime/40 lg:col-span-2">
            <FriesClip />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-button text-lime">
              {COPY.friesLabel}
            </figcaption>
          </figure>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {stills.map((shot) => (
              <figure key={shot.src} className="relative aspect-square overflow-hidden rounded-2xl border border-lime/30">
                <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-button text-lime">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </PageWidth>
    </section>
  );
}
