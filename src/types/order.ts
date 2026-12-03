export type EnquiryItemInput = {
  itemId: string;
  qty: number;
};

export type EnquiryInput = {
  name: string;
  phone: string;
  eventDate: string;
  eventType: string;
  guests: string;
  items: EnquiryItemInput[];
  notes: string;
};

export type EnquiryErrors = {
  name?: string;
  phone?: string;
  date?: string;
  guests?: string;
  itemsMissing?: string;
};
