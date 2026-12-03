'use client';

import { CupSoda, Drumstick, Flame, IceCreamCone, Sparkles, type LucideIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { easeOut } from '@/components/motion/variants';
import { ABOUT_HIGHLIGHTS, type AboutHighlightId } from '@/constants/about';
import { COPY } from '@/constants/copy';

const ICONS: Record<AboutHighlightId, LucideIcon> = {
  shawaya: Flame,
  infused: Sparkles,
  beverages: CupSoda,
  chicken: Drumstick,
  desserts: IceCreamCone,
};

/** The feast, served as the five highlights popping onto the table one by one. */
export function StoryHighlights() {
  const reduce = useReducedMotion();

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutHighlightsLabel}</p>
      <h3 className="mt-1 font-display text-2xl font-black uppercase italic leading-display md:text-3xl">
        {COPY.aboutHighlightsTitle1} <span className="text-neon">{COPY.aboutHighlightsTitle2}</span>
      </h3>
      <ul className="mt-4 grid gap-3">
        {ABOUT_HIGHLIGHTS.map((item, index) => {
          const Icon = ICONS[item.id];
          return (
            <motion.li
              key={item.id}
              className="flex gap-3 rounded-xl border border-lime/25 bg-surface/90 p-4"
              initial={reduce ? false : { opacity: 0, scale: 0.85, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease: easeOut, delay: reduce ? 0 : index * 0.08 }}
            >
              <Icon className="mt-0.5 size-6 shrink-0 text-neon" aria-hidden />
              <div>
                <h4 className="font-display text-xl font-black uppercase italic leading-display">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
