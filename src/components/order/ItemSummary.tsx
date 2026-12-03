import { Trash2 } from 'lucide-react';
import { COPY } from '@/constants/copy';
import { formatPrice } from '@/lib/menu/format-price';
import { findOrderableItem } from '@/lib/order/items';
import type { EnquiryItemInput } from '@/types/order';

type ItemSummaryProps = {
  items: readonly EnquiryItemInput[];
  onRemove: (itemId: string) => void;
};

export function ItemSummary({ items, onRemove }: ItemSummaryProps) {
  const rows = items.flatMap((row) => {
    const item = findOrderableItem(row.itemId);
    return item && row.qty > 0 ? [{ item, qty: row.qty }] : [];
  });

  return (
    <section aria-label={COPY.bulkYourItems} className="mt-4 rounded-2xl border border-line bg-surface/60 p-3">
      <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-lime">
        {COPY.bulkYourItems}
        {rows.length > 0 ? ` (${rows.length})` : ''}
      </h3>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-muted">{COPY.bulkNoItems}</p>
      ) : (
        <ul className="mt-1 divide-y divide-line">
          {rows.map(({ item, qty }) => (
            <li key={item.id} className="flex items-center gap-2 py-1">
              <p className="min-w-0 flex-1 text-sm leading-snug">
                <span className="font-bold text-neon">{qty} &times;</span> {item.name}
              </p>
              <span className="shrink-0 text-sm font-semibold text-muted">{formatPrice(item.priceInr * qty)}</span>
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`${COPY.bulkRemoveItem}: ${item.name}`}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted transition hover:text-neon"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
