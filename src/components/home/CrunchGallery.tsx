import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { ClipTile } from '@/components/shared/ClipTile';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';

const tiles = [
  { clip: ASSETS.clips.fries, label: COPY.friesLabel, className: 'lg:col-span-2 lg:row-span-2', sizes: '(min-width: 1024px) 50vw, 100vw' },
  { clip: ASSETS.clips.wings, label: COPY.wingsLabel, className: '', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
  { clip: ASSETS.clips.zinger, label: COPY.zingerLabel, className: '', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' },
  { clip: ASSETS.clips.popBlast, label: COPY.popLabel, className: 'sm:col-span-2', sizes: '(min-width: 1024px) 50vw, 100vw' },
] as const;

export function CrunchGallery() {
  return (
    <section className="py-16 lg:py-24">
      <PageWidth>
        <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.crunchEyebrow}</p>
            <DisplayTitle lines={[{ text: COPY.crunchTitle1, accent: false }, { text: COPY.crunchTitle2, accent: true }]} />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted lg:text-base">{COPY.crunchBody}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[16rem]">
          {tiles.map((tile) => (
            <Reveal key={tile.label} className={tile.className}>
              <ClipTile
                clip={tile.clip}
                label={tile.label}
                alt={`${tile.label}, Meatverse`}
                sizes={tile.sizes}
                className="aspect-[4/3] h-full w-full lg:aspect-auto"
              />
            </Reveal>
          ))}
        </div>
      </PageWidth>
    </section>
  );
}
