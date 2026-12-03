export type ContactDetail = {
  id: string;
  label: string;
  value: string;
  href?: string;
};

export type MarqueeItemId = 'halal' | 'zinger' | 'no-bun' | 'shawaya' | 'wings' | 'fresh';

export type MarqueeItem = {
  id: MarqueeItemId;
  label: string;
};
