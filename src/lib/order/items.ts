import { MENU } from '@/data/menu';

export type OrderableItem = {
  id: string;
  name: string;
  priceInr: number;
  category: string;
};

function getOrderableItems(): readonly OrderableItem[] {
  return MENU.flatMap((category) =>
    category.items.map((item) => ({
      id: item.id,
      name: item.name,
      priceInr: item.priceInr,
      category: category.name,
    })),
  );
}

export type OrderableGroup = {
  category: string;
  items: readonly OrderableItem[];
};

export function getOrderableGroups(): readonly OrderableGroup[] {
  return MENU.map((category) => ({
    category: category.name,
    items: category.items.map((item) => ({
      id: item.id,
      name: item.name,
      priceInr: item.priceInr,
      category: category.name,
    })),
  }));
}

export function findOrderableItem(id: string): OrderableItem | undefined {
  return getOrderableItems().find((item) => item.id === id);
}
