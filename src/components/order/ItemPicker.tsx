'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { QtyStepper } from '@/components/order/QtyStepper';
import { COPY } from '@/constants/copy';
import { formatPrice } from '@/lib/menu/format-price';
import type { OrderableGroup } from '@/lib/order/items';
import { cn } from '@/lib/utils/cn';
import type { EnquiryItemInput } from '@/types/order';

type ItemPickerProps = {
  groups: readonly OrderableGroup[];
  items: readonly EnquiryItemInput[];
  onSetQty: (itemId: string, qty: number) => void;
};

export function ItemPicker({ groups, items, onSetQty }: ItemPickerProps) {
  const [activeId, setActiveId] = useState(groups[0]?.category ?? '');
  const active = groups.find((group) => group.category === activeId) ?? groups[0];
  const qtyOf = (itemId: string): number => items.find((row) => row.itemId === itemId)?.qty ?? 0;
  const pickedIn = (group: OrderableGroup): number => group.items.filter((item) => qtyOf(item.id) > 0).length;

  if (!active) return null;

  return (
    <div>
      <div
        role="group"
        aria-label={COPY.bulkCategories}
        className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
      >
        {groups.map((group) => {
          const selected = group.category === active.category;
          const picked = pickedIn(group);
          return (
            <button
              key={group.category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveId(group.category)}
              className={cn(
                'inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4 text-sm font-semibold transition',
                selected ? 'border-neon bg-neon-deep text-foreground glow-neon' : 'border-line bg-surface text-muted hover:border-neon/60 hover:text-foreground',
              )}
            >
              {group.category}
              {picked > 0 ? (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-lime text-xs font-bold text-background">{picked}</span>
              ) : null}
            </button>
          );
        })}
      </div>
      <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface/60">
        {active.items.map((item) => {
          const qty = qtyOf(item.id);
          return (
            <li key={item.id} className={cn('flex items-center gap-3 px-3 py-3 transition', qty > 0 && 'bg-neon-deep/10')}>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-snug">{item.name}</p>
                <p className="mt-0.5 text-sm font-semibold text-lime">{formatPrice(item.priceInr)}</p>
              </div>
              {qty > 0 ? (
                <QtyStepper name={item.name} value={qty} onChange={(next) => onSetQty(item.id, next)} />
              ) : (
                <button
                  type="button"
                  onClick={() => onSetQty(item.id, 1)}
                  aria-label={`${COPY.bulkAdd}: ${item.name}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-neon/70 px-4 text-sm font-bold uppercase tracking-button transition hover:bg-neon-deep active:bg-neon-deep"
                >
                  <Plus className="size-4" aria-hidden />
                  {COPY.bulkAdd}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
