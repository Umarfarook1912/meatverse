import { COPY } from '@/constants/copy';
import { normalizeIndianPhone } from '@/lib/order/phone';
import type { ContactEnquiryInput, ContactEnquiryErrors } from '@/types/contact';

export function validateContactEnquiry(input: ContactEnquiryInput): ContactEnquiryErrors {
  const errors: ContactEnquiryErrors = {};
  if (input.name.trim().length < 2) errors.name = COPY.contactErrName;
  if (!normalizeIndianPhone(input.phone)) errors.phone = COPY.contactErrPhone;
  if (input.message.trim().length < 4) errors.message = COPY.contactErrMessage;
  return errors;
}
