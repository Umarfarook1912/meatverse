import { MessageCircle } from 'lucide-react';
import { ContactList } from '@/components/contact/ContactList';
import { StoreMap } from '@/components/contact/StoreMap';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';

export function VisitUs() {
  return (
    <section id="visit" className="border-t border-line py-8 sm:py-12 md:py-16 lg:py-24">
      <PageWidth>
        <RevealGroup className="grid items-start gap-6 sm:gap-8 md:gap-10 lg:grid-cols-2 lg:gap-12">
          <RevealItem>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.visitEyebrow}</p>
            <DisplayTitle
              className="text-[clamp(1.875rem,8vw,2.25rem)] leading-[0.94] sm:text-4xl md:text-5xl lg:text-6xl"
              lines={[{ text: COPY.visitTitle1, accent: false }, { text: COPY.visitTitle2, accent: true }]}
            />
            <p className="mt-3 max-w-lg text-[0.9rem] leading-relaxed text-muted sm:mt-4 sm:text-sm md:text-base lg:text-base">{CONTACT.about}</p>
            <div className="mt-5 sm:mt-6 md:mt-8">
              <ContactList
                omitIds={['whatsapp']}
                className="space-y-4 sm:space-y-5 [&_dd]:text-sm sm:[&_dd]:text-base"
              />
            </div>
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-neon/70 px-5 text-sm font-bold uppercase tracking-button transition hover:bg-neon-deep sm:mt-6 sm:w-auto md:mt-8"
            >
              <MessageCircle className="size-4" aria-hidden />
              {COPY.whatsappOrder}
            </a>
          </RevealItem>
          <RevealItem>
            <StoreMap showDirections={false} mapClassName="h-[240px] sm:h-[300px] md:h-[320px] lg:h-[450px]" />
          </RevealItem>
        </RevealGroup>
      </PageWidth>
    </section>
  );
}
