'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { BulkOrderForm } from '@/components/order/BulkOrderForm';
import { COPY } from '@/constants/copy';

type BulkOrderDialogProps = {
  open: boolean;
  onClose: () => void;
};

function focusableElements(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(
    (node) => !node.hasAttribute('disabled') && node.getAttribute('aria-hidden') !== 'true',
  );
}

export function BulkOrderDialog({ open, onClose }: BulkOrderDialogProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = panelRef.current;
    document.body.classList.add('overflow-hidden');
    const focusTimer = window.setTimeout(() => {
      const first = panel ? focusableElements(panel)[0] : null;
      first?.focus();
    }, 0);

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const items = focusableElements(panel);
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('overflow-hidden');
      lastFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" className="absolute inset-0 bg-background/80 backdrop-blur-sm" aria-label={COPY.bulkClose} onClick={onClose} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bulk-order-title"
            aria-describedby="bulk-order-desc"
            className="relative z-10 flex max-h-[min(96dvh,920px)] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-neon/40 bg-background shadow-[0_0_48px_rgba(255,43,43,0.18)]"
            initial={reduce ? false : { y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 24, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon to-transparent" />
            <header className="relative shrink-0 border-b border-line px-4 py-4 sm:px-6 sm:py-5">
              <p className="pr-12 text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.bulkEyebrow}</p>
              <h2 id="bulk-order-title" className="mt-1 font-display text-3xl font-black uppercase italic leading-display sm:mt-2 sm:text-5xl">
                {COPY.bulkTitle}
              </h2>
              <p id="bulk-order-desc" className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted sm:mt-2">
                {COPY.bulkBody}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full text-muted transition hover:text-foreground"
              >
                <X className="size-5" aria-hidden />
                <span className="sr-only">{COPY.bulkClose}</span>
              </button>
            </header>
            <BulkOrderForm onCancel={onClose} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
