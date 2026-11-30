import type { FulfilmentId } from '@/constants/order';

export type EnquiryItemInput = {
  key: string;
  itemId: string;
  qty: string;
};

export type EnquiryInput = {
  name: string;
  phone: string;
  eventDate: string;
  eventType: string;
  guests: string;
  fulfilment: FulfilmentId | '';
  address: string;
  items: EnquiryItemInput[];
  notes: string;
};

export type EnquiryItemErrors = {
  item?: string;
  qty?: string;
};

export type EnquiryErrors = {
  name?: string;
  phone?: string;
  date?: string;
  guests?: string;
  address?: string;
  itemsMissing?: string;
  items: EnquiryItemErrors[];
};
