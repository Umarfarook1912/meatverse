import { ChefHat, Clock, Flame, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';

const items = [
  { icon: ShieldCheck, label: COPY.halal },
  { icon: Flame, label: COPY.boldFlavour },
  { icon: Clock, label: COPY.freshlyFried },
  { icon: ChefHat, label: COPY.madeToOrder },
] as const;

export function SignatureStrip() {
  return (
    <Reveal className="border-y border-line">
      <PageWidth className="grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex min-h-11 items-center gap-3">
            <item.icon className="size-5 shrink-0 text-lime" aria-hidden />
            <p className="text-sm font-semibold uppercase tracking-button">{item.label}</p>
          </div>
        ))}
      </PageWidth>
    </Reveal>
  );
}
