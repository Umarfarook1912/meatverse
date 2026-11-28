export const CONTACT_ENQUIRY_TYPES = [
  { id: 'general', label: 'General' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'bulk', label: 'Bulk / event' },
  { id: 'franchise', label: 'Franchise' },
] as const;

export type ContactEnquiryTypeId = (typeof CONTACT_ENQUIRY_TYPES)[number]['id'];

export const FRANCHISE_WHATSAPP_TEXT =
  'Hi Meatverse, I am interested in franchise opportunities. Please get in touch when the programme opens.';
