export type FieldType = 'text' | 'tel' | 'textarea';

export type FormField = {
  id: string;
  label: string;
  type: FieldType;
  autoComplete: string;
};

export type ContactDetail = {
  id: string;
  label: string;
  value: string;
  href?: string;
};
