import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { OrderButton } from '@/components/shared/OrderButton';
import { PageWidth } from '@/components/shared/PageWidth';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { CONTACT, SITE } from '@/constants/site';
import { MENU } from '@/data/menu';
import { categoryPath } from '@/constants/routes';

export function Footer() {
  return (
    <footer className="relative bg-surface/50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 -top-6 h-12 bg-linear-to-b from-neon/15 to-transparent" aria-hidden />
      <PageWidth className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="space-y-5 sm:col-span-2 lg:col-span-4">
          <Logo />
          <p className="font-display text-2xl font-black uppercase italic leading-display text-foreground">{SITE.tagline}</p>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-lime">{SITE.halal}</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{CONTACT.about}</p>
          <SocialLinks />
        </div>
        <nav aria-label={COPY.footerQuickLinks} className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerQuickLinks}</p>
          <ul className="mt-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center text-sm text-muted transition hover:text-neon">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={COPY.footerMenu} className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerMenu}</p>
          <ul className="mt-4 columns-1 gap-x-6 space-y-1 sm:columns-2 lg:columns-1 xl:columns-2">
            {MENU.map((category) => (
              <li key={category.slug} className="break-inside-avoid">
                <Link
                  href={categoryPath(category.slug)}
                  className="inline-flex min-h-11 items-center text-sm text-muted transition hover:text-neon"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerContact}</p>
          <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-muted">
            <p>
              <a href={CONTACT.addressHref} target="_blank" rel="noopener noreferrer" className="transition hover:text-neon">
                {CONTACT.address}
              </a>
            </p>
            <p>{CONTACT.hours}</p>
            <p>
              <a href={CONTACT.phoneHref} className="transition hover:text-neon">
                {CONTACT.phone}
              </a>
            </p>
          </address>
        </div>
      </PageWidth>
      <PageWidth className="pb-10">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-neon/25 bg-background/70 px-6 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerCtaEyebrow}</p>
            <p className="mt-2 font-display text-3xl font-black uppercase italic leading-display">{COPY.footerCtaTitle}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{COPY.footerCtaBody}</p>
          </div>
          <OrderButton withChevron />
        </div>
      </PageWidth>
      <div className="border-t border-line/80">
        <PageWidth className="flex flex-col items-start justify-between gap-3 py-5 text-xs text-muted sm:flex-row sm:items-center">
          <p>{COPY.copyright}</p>
          <p className="uppercase tracking-eyebrow">{SITE.halal}</p>
        </PageWidth>
      </div>
    </footer>
  );
}
