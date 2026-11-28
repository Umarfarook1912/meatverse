'use client';

import { useState } from 'react';
import { MenuCard } from '@/components/menu/MenuCard';
import { MENU_FILTERS, COPY } from '@/constants/copy';
import { filterCategories } from '@/lib/menu/queries';
import { cn } from '@/lib/utils/cn';
import type { MenuFilterId } from '@/types/menu';

export function MenuExplorer() {
  const [filter, setFilter] = useState<MenuFilterId>('all');
  const categories = filterCategories(filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="toolbar" aria-label={COPY.menuFilters}>
        {MENU_FILTERS.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium',
                selected ? 'border-lime text-lime' : 'border-line text-muted hover:text-foreground',
              )}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {categories.map((category) => (
          <MenuCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  );
}
