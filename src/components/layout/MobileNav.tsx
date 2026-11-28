'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { OrderButton } from '@/components/shared/OrderButton';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { easeOut } from '@/components/motion/variants';
import { isActive } from '@/lib/nav/is-active';
import { cn } from '@/lib/utils/cn';

type MobileNavProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

export function MobileNav({ open, pathname, onClose }: MobileNavProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('overflow-hidden');
    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-nav"
          className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: easeOut }}
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-neon/20 to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-lime/10 to-transparent" aria-hidden />
          <div className="relative flex items-center justify-between gap-3 border-b border-line px-4 py-4">
            <Link href={ROUTES.home} className="inline-flex items-center gap-2.5" aria-label={COPY.logoAlt} onClick={onClose}>
              <Image src={ASSETS.brand.mark} alt="" width={40} height={40} className="size-10" />
              <span className="font-display text-xl font-black uppercase tracking-wide">
                {SITE.nameUpper}
                <sup className="ml-0.5 text-[0.45em] font-bold">{'\u2122'}</sup>
              </span>
            </Link>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line"
              onClick={onClose}
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">{COPY.closeMenu}</span>
            </button>
          </div>
          <nav aria-label={COPY.primaryNav} className="relative flex flex-1 flex-col px-4 pb-8 pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lime">{COPY.primaryNav}</p>
            <ul className="mt-5 space-y-1">
              {NAV_LINKS.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        'group flex min-h-14 items-center justify-between border-b border-line/80 py-3 transition',
                        active ? 'text-neon' : 'text-foreground hover:text-neon',
                      )}
                      onClick={onClose}
                    >
                      <span className="font-display text-3xl font-black uppercase italic leading-none tracking-wide">
                        {link.label}
                      </span>
                      <span
                        className={cn(
                          'font-display text-sm font-bold tabular-nums',
                          active ? 'text-neon' : 'text-muted',
                        )}
                        aria-hidden
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <OrderButton variant="solid" withChevron onBeforeOpen={onClose} />
            </div>
            <div className="mt-auto space-y-4 pt-10">
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{SITE.halal}</p>
              <SocialLinks />
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
