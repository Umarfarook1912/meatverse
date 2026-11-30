import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { ClipTile } from '@/components/shared/ClipTile';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';

const tiles = [
  { clip: ASSETS.clips.popBlast, label: COPY.popLabel, className: 'md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2', sizes: '(min-width: 768px) 50vw, 100vw' },
  { clip: ASSETS.clips.wings, label: COPY.wingsLabel, className: '', sizes: '(min-width: 768px) 25vw, 100vw' },
  { clip: ASSETS.clips.zinger, label: COPY.zingerLabel, className: '', sizes: '(min-width: 768px) 25vw, 100vw' },
  { clip: ASSETS.clips.fries, label: COPY.friesLabel, className: 'md:col-span-2 lg:col-span-2', sizes: '(min-width: 768px) 50vw, 100vw' },
] as const;

export function CrunchGallery() {
  return (
    <section className="py-12 md:py-24 lg:py-24">
      <PageWidth>
        <RevealGroup>
          <RevealItem className="flex flex-col justify-between gap-4 md:flex-row md:items-end lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.crunchEyebrow}</p>
              <DisplayTitle lines={[{ text: COPY.crunchTitle1, accent: false }, { text: COPY.crunchTitle2, accent: true }]} />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base lg:text-base">{COPY.crunchBody}</p>
          </RevealItem>
        </RevealGroup>
        <RevealGroup className="mt-10 grid gap-4 md:grid-cols-4 md:auto-rows-[16rem] lg:grid-cols-4 lg:auto-rows-[16rem]">
          {tiles.map((tile) => (
            <RevealItem key={tile.label} className={tile.className}>
              <ClipTile
                clip={tile.clip}
                label={tile.label}
                alt={`${tile.label}, Meatverse`}
                sizes={tile.sizes}
                className="aspect-[4/3] h-full w-full md:aspect-auto lg:aspect-auto"
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </PageWidth>
    </section>
  );
}
