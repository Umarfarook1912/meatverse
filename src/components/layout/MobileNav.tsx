'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { OrderButton } from '@/components/shared/OrderButton';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { CONTACT, SITE } from '@/constants/site';
import { sheet } from '@/components/motion/variants';
import { isActive } from '@/lib/nav/is-active';
import { cn } from '@/lib/utils/cn';

type MobileNavProps = {
  open: boolean;
  pathname: string;
  onClose: () => void;
};

const quickLinks = [
  { href: CONTACT.phoneHref, label: COPY.callNow, icon: Phone, external: false },
  { href: CONTACT.whatsappHref, label: COPY.whatsappOrder, icon: MessageCircle, external: true },
  { href: CONTACT.addressHref, label: COPY.getDirections, icon: MapPin, external: true },
] as const;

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
          className="fixed inset-0 z-50 md:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            aria-label={COPY.closeMenu}
            onClick={onClose}
          />
          <motion.nav
            id="mobile-nav"
            aria-label={COPY.primaryNav}
            className="absolute inset-y-0 right-0 z-10 flex w-[min(100%,22rem)] flex-col border-l border-neon/25 bg-surface shadow-[-24px_0_60px_rgba(0,0,0,0.55)]"
            variants={reduce ? undefined : sheet}
            initial={reduce ? false : 'hidden'}
            animate="show"
            exit={reduce ? undefined : 'exit'}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <p className="font-display text-lg font-black uppercase tracking-wide text-foreground">
                  {SITE.nameUpper}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-lime">
                  {SITE.tagline}
                </p>
              </div>
              <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-neon/50 hover:text-foreground"
                onClick={onClose}
              >
                <X className="size-4" aria-hidden />
                <span className="sr-only">{COPY.closeMenu}</span>
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-4 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <ul className="space-y-1.5">
                {NAV_LINKS.map((link, index) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          'flex min-h-12 items-center justify-between gap-3 rounded-2xl px-4 text-sm font-semibold uppercase tracking-button transition',
                          active
                            ? 'bg-neon-deep text-foreground glow-neon'
                            : 'text-muted hover:bg-surface-raised hover:text-foreground',
                        )}
                        onClick={onClose}
                      >
                        <span>{link.label}</span>
                        <span
                          className={cn(
                            'font-display text-xs font-bold tabular-nums',
                            active ? 'text-foreground/80' : 'text-line',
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

              <div className="mt-6 px-1">
                <OrderButton variant="solid" withChevron onBeforeOpen={onClose} />
              </div>

              <div className="mt-auto space-y-4 border-t border-line pt-5">
                <div className="rounded-2xl border border-lime/25 bg-lime/5 px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lime">{SITE.halal}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{CONTACT.hours}</p>
                  <a
                    href={CONTACT.phoneHref}
                    className="mt-2 inline-flex text-sm font-semibold text-foreground transition hover:text-neon"
                    onClick={onClose}
                  >
                    {CONTACT.phone}
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {quickLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex flex-col items-center gap-2 rounded-2xl border border-line bg-background/50 px-2 py-3 text-center transition hover:border-neon/50 hover:bg-surface-raised"
                      onClick={onClose}
                    >
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-neon/35 bg-neon/10 text-neon">
                        <item.icon className="size-4" aria-hidden />
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-button text-muted">{item.label}</span>
                    </a>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 px-1 pb-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{COPY.socialNav}</p>
                  <SocialLinks size="sm" />
                </div>
              </div>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
