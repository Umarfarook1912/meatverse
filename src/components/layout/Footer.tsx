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
      <PageWidth className="grid gap-6 py-8 md:grid-cols-12 md:gap-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="space-y-3 text-center md:col-span-4 md:space-y-5 md:text-left lg:col-span-4">
          <Logo />
          <p className="font-display text-lg font-black uppercase italic leading-display text-foreground md:text-2xl">
            {SITE.tagline}
          </p>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-lime">{SITE.halal}</p>
          <p className="hidden max-w-sm text-sm leading-relaxed text-muted md:block">{CONTACT.about}</p>
          <SocialLinks className="justify-center md:justify-start" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:contents">
          <nav aria-label={COPY.footerQuickLinks} className="md:col-span-2 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerQuickLinks}</p>
            <ul className="mt-2.5 space-y-0.5 md:mt-4 md:space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-9 items-center text-sm text-muted transition hover:text-neon md:min-h-11">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={COPY.footerMenu} className="md:col-span-3 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerMenu}</p>
            <ul className="mt-2.5 columns-1 gap-x-6 space-y-0.5 md:mt-4 md:space-y-1 md:columns-1 lg:columns-1 xl:columns-2">
              {MENU.map((category) => (
                <li key={category.slug} className="break-inside-avoid">
                  <Link
                    href={categoryPath(category.slug)}
                    className="inline-flex min-h-9 items-center text-sm text-muted transition hover:text-neon md:min-h-11"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="md:col-span-3 lg:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerContact}</p>
          <address className="mt-2.5 space-y-2 text-sm not-italic leading-relaxed text-muted md:mt-4 md:space-y-3">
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
      <PageWidth className="pb-6 md:pb-10">
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-neon/25 bg-background/70 px-4 py-4 md:flex-row md:items-center md:gap-6 md:rounded-3xl md:px-6 md:py-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.footerCtaEyebrow}</p>
            <p className="mt-1 font-display text-xl font-black uppercase italic leading-display md:mt-2 md:text-3xl">
              {COPY.footerCtaTitle}
            </p>
            <p className="mt-1 hidden max-w-md text-sm leading-relaxed text-muted md:mt-2 md:block">{COPY.footerCtaBody}</p>
          </div>
          <OrderButton withChevron className="w-full md:w-auto" />
        </div>
      </PageWidth>
      <div className="border-t border-line/80">
        <PageWidth className="flex flex-col items-center justify-between gap-2 py-4 text-center text-xs text-muted md:flex-row md:items-center md:gap-3 md:py-5 md:text-left">
          <p>{COPY.copyright}</p>
          <p className="uppercase tracking-eyebrow">{SITE.halal}</p>
        </PageWidth>
      </div>
    </footer>
  );
}
