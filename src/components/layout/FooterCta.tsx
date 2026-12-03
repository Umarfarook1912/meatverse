import { OrderButton } from '@/components/shared/OrderButton';
import { COPY } from '@/constants/copy';

export function FooterCta() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-neon/25 bg-background/70 px-4 py-5 text-center md:flex-row md:justify-between md:gap-6 md:rounded-3xl md:px-6 md:py-6 md:text-left">
      <div>
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerCtaEyebrow}</p>
        <p className="mt-1 font-display text-2xl font-black uppercase italic leading-display md:mt-2 md:text-3xl">{COPY.footerCtaTitle}</p>
        <p className="mt-1 max-w-md text-sm leading-relaxed text-muted md:mt-2">{COPY.footerCtaBody}</p>
      </div>
      <OrderButton withChevron className="w-full md:w-auto" />
    </div>
  );
}
