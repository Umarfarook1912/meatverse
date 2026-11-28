'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { OrderButton } from '@/components/shared/OrderButton';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { COPY } from '@/constants/copy';
import { NAV_LINKS } from '@/constants/nav';
import { sheet } from '@/components/motion/variants';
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
          className="fixed inset-0 z-50 lg:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-background/80" aria-label={COPY.closeMenu} onClick={onClose} />
          <motion.nav
            id="mobile-nav"
            aria-label={COPY.primaryNav}
            className="absolute inset-y-0 right-0 z-10 flex w-full max-w-sm flex-col bg-surface p-6"
            variants={reduce ? undefined : sheet}
            initial={reduce ? false : 'hidden'}
            animate="show"
            exit={reduce ? undefined : 'exit'}
          >
            <button type="button" className="inline-flex size-11 items-center justify-center self-end" onClick={onClose}>
              <X className="size-5" aria-hidden />
              <span className="sr-only">{COPY.closeMenu}</span>
            </button>
            <ul className="mt-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex min-h-11 items-center text-lg font-medium',
                      isActive(pathname, link.href) ? 'text-neon' : 'text-foreground',
                    )}
                    onClick={onClose}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <OrderButton variant="solid" onBeforeOpen={onClose} />
            </div>
            <div className="mt-auto pt-10">
              <SocialLinks />
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
