import { EVENT_TYPES, FULFILMENT_OPTIONS } from '@/constants/order';
import { formatPrice } from '@/lib/menu/format-price';
import { formatEventDate } from '@/lib/order/date';
import { findOrderableItem } from '@/lib/order/items';
import { formatIndianPhone, normalizeIndianPhone } from '@/lib/order/phone';
import type { EnquiryInput } from '@/types/order';

function labelOf<T extends { id: string; label: string }>(options: readonly T[], id: string): string {
  return options.find((option) => option.id === id)?.label ?? id;
}

export function buildWhatsAppMessage(input: EnquiryInput): string {
  const phone = normalizeIndianPhone(input.phone) ?? input.phone.trim();
  const lines: string[] = [
    'Meatverse — Bulk / Event Order Enquiry',
    '',
    `Name: ${input.name.trim()}`,
    `Phone: ${formatIndianPhone(phone)}`,
    `Event date: ${formatEventDate(input.eventDate)}`,
  ];
  if (input.eventType) lines.push(`Event type: ${labelOf(EVENT_TYPES, input.eventType)}`);
  if (input.guests.trim()) lines.push(`Guests: ${input.guests.trim()}`);
  if (input.fulfilment) lines.push(`Fulfilment: ${labelOf(FULFILMENT_OPTIONS, input.fulfilment)}`);
  if (input.fulfilment === 'delivery' && input.address.trim()) {
    lines.push(`Address / area: ${input.address.trim()}`);
  }
  lines.push('', 'Items:');
  let total = 0;
  for (const row of input.items) {
    const item = findOrderableItem(row.itemId);
    const qty = Number(row.qty);
    if (!item || !Number.isFinite(qty) || qty < 1) continue;
    const lineTotal = item.priceInr * qty;
    total += lineTotal;
    lines.push(`• ${item.category} — ${item.name} × ${qty} (${formatPrice(item.priceInr)} each)`);
  }
  if (total > 0) {
    lines.push('', `Estimated menu total: ${formatPrice(total)}`);
  }
  if (input.notes.trim()) {
    lines.push('', `Notes: ${input.notes.trim()}`);
  }
  lines.push('', 'Sent from the Meatverse website.');
  return lines.join('\n');
}

export function whatsappEnquiryUrl(input: EnquiryInput, baseHref: string): string {
  return `${baseHref}?text=${encodeURIComponent(buildWhatsAppMessage(input))}`;
}
