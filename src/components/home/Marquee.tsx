import { Flame } from 'lucide-react';
import { COPY, MARQUEE_ITEMS } from '@/constants/copy';

export function Marquee() {
  const loop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section aria-label={COPY.signatureEyebrow} className="relative overflow-hidden border-y border-neon/30 bg-neon-deep/10 py-4">
      <ul className="animate-marquee flex w-max items-center">
        {loop.map((item, index) => (
          <li
            key={`${item}-${index}`}
            aria-hidden={index >= MARQUEE_ITEMS.length ? true : undefined}
            className="flex items-center gap-6 pr-6 font-display text-xl font-black uppercase italic tracking-wide sm:text-2xl"
          >
            {item}
            <Flame className="size-5 text-neon" aria-hidden />
          </li>
        ))}
      </ul>
    </section>
  );
}
