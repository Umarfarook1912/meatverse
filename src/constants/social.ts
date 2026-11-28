import { CONTACT } from '@/constants/site';

export const SOCIAL_LINKS = [
  { id: 'instagram', label: 'Instagram', href: CONTACT.instagramHref },
  { id: 'whatsapp', label: 'WhatsApp', href: CONTACT.whatsappHref },
  { id: 'maps', label: 'Google Maps', href: CONTACT.addressHref },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]['id'];
