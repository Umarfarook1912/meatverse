export const EVENT_TYPES = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'wedding', label: 'Wedding' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'party', label: 'Party' },
  { id: 'other', label: 'Other' },
] as const;

export const ORDER_LIMITS = {
  maxQty: 99,
} as const;

/** Bulk orders are collected from the store. Delivery is not offered. */
export const FULFILMENT_LABEL = 'Pickup';
