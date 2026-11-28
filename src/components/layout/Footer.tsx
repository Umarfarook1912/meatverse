import Image from 'next/image';
import Link from 'next/link';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { CONTACT_PLACEHOLDERS, COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { SITE } from '@/constants/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <PageWidth className="grid gap-10 py-14 md:grid-cols-3">
        <div className="space-y-4">
          <Image src={ASSETS.brand.badge} alt={COPY.badgeAlt} width={112} height={112} className="size-24 rounded-full" />
          <p className="font-display text-2xl font-black uppercase italic leading-display">{SITE.tagline}</p>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-lime">{SITE.halal}</p>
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
        <dl className="space-y-3 text-sm">
          {CONTACT_PLACEHOLDERS.map((item) => (
            <div key={item.id}>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{item.label}</dt>
              <dd className="mt-1 text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>
      </PageWidth>
    </footer>
  );
}
