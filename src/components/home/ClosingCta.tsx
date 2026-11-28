import { Reveal } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { OrderButton } from '@/components/shared/OrderButton';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';

export function ClosingCta() {
  return (
    <section className="border-t border-line py-16 lg:py-24">
      <PageWidth className="flex flex-col items-start gap-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.closingEyebrow}</p>
          <DisplayTitle lines={[{ text: COPY.closingTitle1, accent: false }, { text: COPY.closingTitle2, accent: true }]} />
        </Reveal>
        <OrderButton withChevron />
      </PageWidth>
    </section>
  );
}
