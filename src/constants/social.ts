import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: CONTACT.instagramHref },
  { id: 'whatsapp', label: 'WhatsApp', href: CONTACT.whatsappHref },
  { id: 'maps', label: 'Google Maps', href: CONTACT.addressHref },
] as const;

/** Phone shortcut shown beside the social icons in the footer. */
export const CALL_LINK = { id: 'call', label: COPY.callNow, href: CONTACT.phoneHref } as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]['id'] | typeof CALL_LINK.id;
