import Image from 'next/image';
import Link from 'next/link';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { ContactList } from '@/components/contact/ContactList';
import { COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { CONTACT, SITE } from '@/constants/site';

export function Footer() {
  return (
    <footer className="border-t border-neon/20 bg-surface/40">
      <PageWidth className="grid gap-10 py-14 md:grid-cols-[1fr_auto_1.4fr] md:gap-16">
        <div className="space-y-4">
          <Image src={ASSETS.brand.badge} alt={COPY.badgeAlt} width={112} height={112} className="size-24 rounded-full" />
          <p className="font-display text-2xl font-black uppercase italic leading-display">{SITE.tagline}</p>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-lime">{SITE.halal}</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{CONTACT.about}</p>
        </div>
        <nav aria-label={COPY.footerNav}>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-muted hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ContactList compact />
      </PageWidth>
    </footer>
  );
}
