import { CONTACT } from '@/constants/site';
import type { ContactDetail, FormField } from '@/types/site';
import type { MenuBadge, MenuFilter } from '@/types/menu';

export const COPY = {
  primaryNav: 'Primary',
  footerNav: 'Footer',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  orderNow: 'Order Now',
  register: 'Register',
  viewBoard: 'View board',
  viewStory: 'View story',
  viewMenu: 'View menu',
  closeBoard: 'Close',
  fromPrice: 'From',
  addons: 'Add-ons',
  heroEyebrow: 'MEATVERSE',
  heroLine1: 'The',
  heroLine2: 'Zinger',
  heroLine3: 'Burger',
  heroBody:
    'Our signature crispy chicken burger — crunchy, juicy and packed with bold Meatverse flavour.',
  heroImageAlt: 'Zinger burger floating in a red neon ring, Meatverse',
  logoAlt: 'Meatverse',
  badgeAlt: 'Meatverse, Taste Beyond Earth',
  signatureEyebrow: 'The crunch',
  categoriesEyebrow: 'The menu',
  categoriesTitle1: 'Pick your',
  categoriesTitle2: 'crunch',
  shawayaEyebrow: 'Dindigul',
  shawayaTitle1: 'First Shawaya',
  shawayaTitle2: 'in Dindigul',
  shawayaBody:
    'Slow roasted over a low flame with Arabian spices, served with fresh kuboos.',
  infusedBody:
    'Slow roasted, then infused with signature sauce so the flavour sits inside the meat.',
  closingEyebrow: 'Taste beyond earth',
  closingTitle1: 'Hot. Crispy.',
  closingTitle2: 'Unstoppable.',
  halal: '100% Halal',
  boldFlavour: 'Bold flavour',
  freshlyFried: 'Freshly fried',
  madeToOrder: 'Made to order',
  menuFilters: 'Menu filters',
  menuEyebrow: 'Menu',
  menuTitle1: 'Bold crunch.',
  menuTitle2: 'Juicy punch.',
  combosEyebrow: 'Share',
  combosTitle1: 'Meals for',
  combosTitle2: 'the crew',
  combosBody: 'Share plates already priced on the menu boards.',
  aboutEyebrow: 'About',
  aboutTitle1: 'Taste',
  aboutTitle2: 'beyond earth',
  aboutTaglineBody:
    'Crispy chicken, bold flavour, served hot. The Meatverse mark carries one line: Taste Beyond Earth.',
  aboutHalalBody: '100% halal chicken. You can trust it.',
  aboutShawayaBody:
    'Slow roasted over a low flame with Arabian spices, juicy inside and crispy outside, served with fresh kuboos. The first Shawaya in Dindigul.',
  aboutInfusedBody:
    'Infused Shawaya is slow roasted, then our signature sauce is injected into the meat so the flavour sits inside every bite.',
  franchiseEyebrow: 'Franchise',
  franchiseTitle1: 'Bring the',
  franchiseTitle2: 'crunch',
  franchiseBody:
    'Meatverse is 100% halal crispy chicken, plus the first Shawaya in Dindigul. This form is for people who want that range in their city.',
  franchiseNotice: 'Enquiries are not stored yet. This form does not send.',
  sendEnquiry: 'Send enquiry',
  contactEyebrow: 'Contact',
  contactTitle1: 'Order',
  contactTitle2: 'now',
  contactBody: 'Call or WhatsApp to order, or drop in on Palani Road. We are open every evening.',
  mapTitle: 'Meatverse on Google Maps',
  crunchEyebrow: 'Hot out of the fryer',
  crunchTitle1: 'Crunch',
  crunchTitle2: 'on camera',
  crunchBody: 'Every order is fried fresh when you ask for it. This is what lands on your tray.',
  friesLabel: 'Fries',
  wingsLabel: 'Wing Storm',
  zingerLabel: 'Zinger Burger',
  popLabel: 'Pop Blast',
  shawayaLabel: 'Shawaya',
  visitEyebrow: 'Visit us',
  visitTitle1: 'Find us in',
  visitTitle2: 'Dindigul',
  callNow: 'Call now',
  whatsappOrder: 'WhatsApp',
  getDirections: 'Directions',
  openToday: 'Open every evening',
  contactNotice: 'Messages are not stored yet. This form does not send.',
  sendMessage: 'Send message',
  registerEyebrow: 'Register',
  registerTitle1: 'Accounts open',
  registerTitle2: 'after launch',
  registerBody: 'Register does not create an account in this version.',
  browseMenu: 'Browse the menu',
  notFoundTitle: 'Lost in orbit',
  notFoundBody: 'That page is not on the menu.',
  backHome: 'Back home',
  errorTitle: 'Something broke',
  errorBody: 'Reload this screen and try the page again.',
  tryAgain: 'Try again',
  loading: 'Loading',
  skip: 'Skip to content',
} as const;

export const BADGE_LABEL: Record<MenuBadge, string> = {
  bestseller: 'Bestseller',
  'best-value': 'Best value',
  'most-ordered': 'Most ordered',
  family: 'Family pick',
  starter: 'Starter',
  'entry-pick': 'Entry pick',
};

export const MARQUEE_ITEMS: readonly string[] = [
  COPY.halal,
  'Zinger burgers',
  'No-bun burgers',
  'Shawaya',
  'Crispy wings',
  COPY.freshlyFried,
];

export const MENU_FILTERS: readonly MenuFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'wings', label: 'Wings' },
  { id: 'popcorn', label: 'Popcorn' },
  { id: 'lollipop', label: 'Lollipop' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'fried-chicken', label: 'Fried chicken' },
  { id: 'strips', label: 'Strips' },
  { id: 'shawaya', label: 'Shawaya' },
];

export const ENQUIRY_FIELDS: readonly FormField[] = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { id: 'city', label: 'City', type: 'text', autoComplete: 'address-level2' },
  { id: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
];

export const CONTACT_FIELDS: readonly FormField[] = [
  { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { id: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { id: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
];

export const CONTACT_DETAILS: readonly ContactDetail[] = [
  { id: 'address', label: 'Address', value: CONTACT.address, href: CONTACT.addressHref },
  { id: 'hours', label: 'Hours', value: CONTACT.hours },
  { id: 'phone', label: 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref },
  { id: 'whatsapp', label: 'WhatsApp', value: CONTACT.whatsapp, href: CONTACT.whatsappHref },
  { id: 'instagram', label: 'Instagram', value: CONTACT.instagram, href: CONTACT.instagramHref },
];
