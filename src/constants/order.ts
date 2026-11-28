export const EVENT_TYPES = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'party', label: 'Party' },
  { id: 'other', label: 'Other' },
] as const;

export type EventTypeId = (typeof EVENT_TYPES)[number]['id'];

export const FULFILMENT_OPTIONS = [
  { id: 'pickup', label: 'Pickup' },
  { id: 'delivery', label: 'Delivery' },
] as const;

export type FulfilmentId = (typeof FULFILMENT_OPTIONS)[number]['id'];
