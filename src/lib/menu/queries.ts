import { MENU } from '@/data/menu';
import type { MenuCategory, MenuFilterId } from '@/types/menu';

export function fromPrice(category: MenuCategory): number {
  return Math.min(...category.items.map((item) => item.priceInr));
}

export function getCategory(slug: string): MenuCategory | undefined {
  return MENU.find((category) => category.slug === slug);
}

export function filterCategories(filter: MenuFilterId): readonly MenuCategory[] {
  if (filter === 'all') return MENU;
  return MENU.filter((category) => category.filter === filter);
}
