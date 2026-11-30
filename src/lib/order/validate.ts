import { COPY } from '@/constants/copy';
import { isEventDateValid } from '@/lib/order/date';
import { findOrderableItem } from '@/lib/order/items';
import { normalizeIndianPhone } from '@/lib/order/phone';
import type { EnquiryInput, EnquiryItemInput, EnquiryErrors } from '@/types/order';

function optionalPositiveInt(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (!/^[1-9]\d{0,5}$/.test(trimmed)) return COPY.bulkErrGuests;
  return undefined;
}

function itemErrors(items: readonly EnquiryItemInput[]): { list: EnquiryErrors['items']; missing: boolean } {
  const filled = items.filter((row) => row.itemId || row.qty.trim());
  if (filled.length === 0) {
    return { list: items.map(() => ({})), missing: true };
  }
  const list = items.map((row) => {
    const empty = !row.itemId && !row.qty.trim();
    if (empty) return {};
    const rowErrors: { item?: string; qty?: string } = {};
    if (!row.itemId || !findOrderableItem(row.itemId)) {
      rowErrors.item = COPY.bulkErrItem;
    }
    if (!/^[1-9]\d{0,3}$/.test(row.qty.trim())) {
      rowErrors.qty = COPY.bulkErrQty;
    }
    return rowErrors;
  });
  return { list, missing: false };
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = { items: [] };
  if (input.name.trim().length < 2) errors.name = COPY.bulkErrName;
  if (!normalizeIndianPhone(input.phone)) errors.phone = COPY.bulkErrPhone;
  if (!isEventDateValid(input.eventDate)) errors.date = COPY.bulkErrDate;
  const guestsError = optionalPositiveInt(input.guests);
  if (guestsError) errors.guests = guestsError;
  if (input.fulfilment === 'delivery' && input.address.trim().length < 3) {
    errors.address = COPY.bulkErrAddress;
  }
  const itemResult = itemErrors(input.items);
  errors.items = itemResult.list;
  if (itemResult.missing) errors.itemsMissing = COPY.bulkErrItems;
  return errors;
}

export function hasEnquiryErrors(errors: EnquiryErrors): boolean {
  if (errors.name || errors.phone || errors.date || errors.guests || errors.address || errors.itemsMissing) {
    return true;
  }
  return errors.items.some((row) => Boolean(row.item || row.qty));
}
