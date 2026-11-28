import type { ContactEnquiryTypeId } from '@/constants/contact';

export type ContactEnquiryInput = {
  name: string;
  phone: string;
  enquiryType: ContactEnquiryTypeId | '';
  message: string;
};

export type ContactEnquiryErrors = {
  name?: string;
  phone?: string;
  message?: string;
};
