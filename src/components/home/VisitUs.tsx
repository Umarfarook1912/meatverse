import { MessageCircle, Navigation, Phone } from 'lucide-react';
import { ContactList } from '@/components/contact/ContactList';
import { StoreMap } from '@/components/contact/StoreMap';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';

const actions = [
  { href: CONTACT.phoneHref, label: COPY.callNow, icon: Phone, solid: true, external: false },
  { href: CONTACT.whatsappHref, label: COPY.whatsappOrder, icon: MessageCircle, solid: false, external: true },
  { href: CONTACT.addressHref, label: COPY.getDirections, icon: Navigation, solid: false, external: true },
] as const;

export function VisitUs() {
  return (
    <section id="visit" className="border-t border-line py-12 md:py-24 lg:py-24">
      <PageWidth>
        <RevealGroup className="grid items-start gap-10 md:grid-cols-2 lg:grid-cols-2">
          <RevealItem>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.visitEyebrow}</p>
            <DisplayTitle lines={[{ text: COPY.visitTitle1, accent: false }, { text: COPY.visitTitle2, accent: true }]} />
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted md:text-base lg:text-base">{CONTACT.about}</p>
            <div className="mt-8">
              <ContactList />
            </div>
            <div className="mt-6">
              <SocialLinks />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={
                    action.solid
                      ? 'inline-flex min-h-11 items-center gap-2 rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button glow-neon transition hover:bg-neon'
                      : 'inline-flex min-h-11 items-center gap-2 rounded-full border border-neon/70 px-5 text-sm font-bold uppercase tracking-button transition hover:bg-neon-deep'
                  }
                >
                  <action.icon className="size-4" aria-hidden />
                  {action.label}
                </a>
              ))}
            </div>
          </RevealItem>
          <RevealItem>
            <StoreMap />
          </RevealItem>
        </RevealGroup>
      </PageWidth>
    </section>
  );
}
