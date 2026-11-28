import { CONTACT_ENQUIRY_TYPES } from '@/constants/contact';
import { formatIndianPhone, normalizeIndianPhone } from '@/lib/order/phone';
import type { ContactEnquiryInput } from '@/types/contact';

export function buildContactWhatsAppMessage(input: ContactEnquiryInput): string {
  const phone = normalizeIndianPhone(input.phone) ?? input.phone.trim();
  const lines = [
    'Meatverse — Contact enquiry',
    '',
    `Name: ${input.name.trim()}`,
    `Phone: ${formatIndianPhone(phone)}`,
  ];
  if (input.enquiryType) {
    const typeLabel = CONTACT_ENQUIRY_TYPES.find((item) => item.id === input.enquiryType)?.label ?? input.enquiryType;
    lines.push(`Type: ${typeLabel}`);
  }
  lines.push('', 'Message:', input.message.trim(), '', 'Sent from the Meatverse website.');
  return lines.join('\n');
}

export function contactWhatsAppUrl(input: ContactEnquiryInput, baseHref: string): string {
  return `${baseHref}?text=${encodeURIComponent(buildContactWhatsAppMessage(input))}`;
}
