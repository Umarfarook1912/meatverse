import Image from 'next/image';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { OrderButton } from '@/components/shared/OrderButton';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';

export function ClosingCta() {
  return (
    <section className="relative isolate overflow-hidden border-t border-line py-16 md:py-28 lg:py-28">
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-3/5" aria-hidden>
        <Image src={ASSETS.photos.friedChicken} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover opacity-50 md:opacity-80" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/60 to-transparent" />
      </div>
      <PageWidth>
        <RevealGroup className="flex flex-col items-start gap-6">
          <RevealItem>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.closingEyebrow}</p>
            <DisplayTitle lines={[{ text: COPY.closingTitle1, accent: false }, { text: COPY.closingTitle2, accent: true }]} />
            <p className="mt-4 text-sm font-semibold uppercase tracking-button text-foreground/80">
              {COPY.openToday} &middot; {CONTACT.hours}
            </p>
          </RevealItem>
          <RevealItem>
            <OrderButton withChevron size="lg" />
          </RevealItem>
        </RevealGroup>
      </PageWidth>
    </section>
  );
}
