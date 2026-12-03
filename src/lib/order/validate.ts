import { COPY } from '@/constants/copy';
import { isEventDateValid } from '@/lib/order/date';
import { findOrderableItem } from '@/lib/order/items';
import { normalizeIndianPhone } from '@/lib/order/phone';
import type { EnquiryErrors, EnquiryInput } from '@/types/order';

function optionalPositiveInt(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (!/^[1-9]\d{0,5}$/.test(trimmed)) return COPY.bulkErrGuests;
  return undefined;
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (input.name.trim().length < 2) errors.name = COPY.bulkErrName;
  if (!normalizeIndianPhone(input.phone)) errors.phone = COPY.bulkErrPhone;
  if (!isEventDateValid(input.eventDate)) errors.date = COPY.bulkErrDate;
  const guestsError = optionalPositiveInt(input.guests);
  if (guestsError) errors.guests = guestsError;
  const hasItem = input.items.some((row) => row.qty >= 1 && Boolean(findOrderableItem(row.itemId)));
  if (!hasItem) errors.itemsMissing = COPY.bulkErrItems;
  return errors;
}

export function hasEnquiryErrors(errors: EnquiryErrors): boolean {
  return Boolean(errors.name || errors.phone || errors.date || errors.guests || errors.itemsMissing);
}
