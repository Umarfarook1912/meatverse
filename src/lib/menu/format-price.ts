import { CURRENCY } from '@/constants/site';

export function formatPrice(amount: number): string {
  return `${CURRENCY.symbol}${amount}`;
}
