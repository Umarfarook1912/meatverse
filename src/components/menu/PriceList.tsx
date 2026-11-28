import { BADGE_LABEL, COPY } from '@/constants/copy';
import { formatPrice } from '@/lib/menu/format-price';
import type { PriceListProps } from '@/types/components';
import type { MenuItem } from '@/types/menu';

function Row({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-center justify-between gap-4 py-4">
      <div>
        {item.badge ? (
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{BADGE_LABEL[item.badge]}</p>
        ) : null}
        <p className="font-medium">{item.name}</p>
        {item.note ? <p className="text-sm text-muted">{item.note}</p> : null}
      </div>
      <p className="font-display text-3xl font-bold text-lime">{formatPrice(item.priceInr)}</p>
    </li>
  );
}

export function PriceList({ items, addons }: PriceListProps) {
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <Row key={item.id} item={item} />
        ))}
      </ul>
      {addons && addons.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.addons}</h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {addons.map((item) => (
              <Row key={item.id} item={item} />
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
