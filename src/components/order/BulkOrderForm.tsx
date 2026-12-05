'use client';

import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import posthog from 'posthog-js';
import { BulkOrderFields } from '@/components/order/BulkOrderFields';
import { FieldError, fieldClass } from '@/components/order/FormField';
import { ItemPicker } from '@/components/order/ItemPicker';
import { ItemSummary } from '@/components/order/ItemSummary';
import { COPY } from '@/constants/copy';
import { ORDER_LIMITS } from '@/constants/order';
import { CONTACT } from '@/constants/site';
import { formatPrice } from '@/lib/menu/format-price';
import { findOrderableItem, getOrderableGroups } from '@/lib/order/items';
import { restaurantLog } from '@/lib/posthog-log';
import { whatsappEnquiryUrl } from '@/lib/order/message';
import { hasEnquiryErrors, validateEnquiry } from '@/lib/order/validate';
import { cn } from '@/lib/utils/cn';
import type { EnquiryErrors, EnquiryInput } from '@/types/order';

type BulkOrderFormProps = {
  onCancel: () => void;
};

const emptyForm = (): EnquiryInput => ({
  name: '',
  phone: '',
  eventDate: '',
  eventType: '',
  guests: '',
  items: [],
  notes: '',
});

export function BulkOrderForm({ onCancel }: BulkOrderFormProps) {
  const formId = useId();
  const itemsRef = useRef<HTMLFieldSetElement>(null);
  const groups = useMemo(() => getOrderableGroups(), []);
  const [form, setForm] = useState<EnquiryInput>(emptyForm);
  const [errors, setErrors] = useState<EnquiryErrors>({});

  const estimate = form.items.reduce((sum, row) => sum + (findOrderableItem(row.itemId)?.priceInr ?? 0) * row.qty, 0);

  const setField = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]): void => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key === 'eventDate' ? 'date' : key]: undefined }));
  };

  const setQty = (itemId: string, qty: number): void => {
    const next = Math.min(ORDER_LIMITS.maxQty, Math.max(0, qty));
    setForm((current) => {
      const exists = current.items.some((row) => row.itemId === itemId);
      if (next === 0) return { ...current, items: current.items.filter((row) => row.itemId !== itemId) };
      const items = exists
        ? current.items.map((row) => (row.itemId === itemId ? { ...row, qty: next } : row))
        : [...current.items, { itemId, qty: next }];
      return { ...current, items };
    });
    setErrors((current) => ({ ...current, itemsMissing: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors = validateEnquiry(form);
    setErrors(nextErrors);
    if (hasEnquiryErrors(nextErrors)) {
      const formElement = event.currentTarget;
      requestAnimationFrame(() => {
        const invalid = formElement.querySelector<HTMLElement>('[aria-invalid="true"]');
        (invalid ?? itemsRef.current)?.focus();
      });
      return;
    }
    const totalQuantity = form.items.reduce((total, item) => total + item.qty, 0);
    posthog.capture('bulk_order_submitted', {
      event_type: form.eventType,
      item_count: form.items.length,
      total_quantity: totalQuantity,
      estimated_total_inr: estimate,
    });
    restaurantLog.info('Bulk order WhatsApp handoff started', {
      action: 'bulk_order_whatsapp_handoff',
      event_type: form.eventType,
      item_count: form.items.length,
      total_quantity: totalQuantity,
      estimated_total_inr: estimate,
    });

    const link = document.createElement('a');
    link.href = whatsappEnquiryUrl(form, CONTACT.whatsappHref);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.append(link);
    link.click();
    link.remove();
    onCancel();
  };

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={handleSubmit}>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-width:none] [-ms-overflow-style:none] sm:space-y-4 sm:px-6 sm:py-5 [&::-webkit-scrollbar]:hidden">
        <BulkOrderFields formId={formId} form={form} errors={errors} onChange={setField} />
        <fieldset ref={itemsRef} tabIndex={-1} className="min-w-0 outline-none" aria-describedby={errors.itemsMissing ? `${formId}-items-error` : undefined}>
          <legend className="text-sm font-medium">
            {COPY.bulkItems}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
          </legend>
          <p className="mt-1 text-sm text-muted">{COPY.bulkItemsHint}</p>
          <div className="mt-3">
            <ItemPicker groups={groups} items={form.items} onSetQty={setQty} />
          </div>
          <ItemSummary items={form.items} onRemove={(itemId) => setQty(itemId, 0)} />
          <FieldError id={`${formId}-items-error`} message={errors.itemsMissing} />
        </fieldset>
        <label className="block text-sm font-medium" htmlFor={`${formId}-notes`}>
          {COPY.bulkNotes}
          <textarea
            id={`${formId}-notes`}
            name="notes"
            rows={2}
            value={form.notes}
            onChange={(event) => setField('notes', event.target.value)}
            className={cn(fieldClass, 'rounded-2xl border-line py-3')}
          />
        </label>
      </div>
      <div className="flex shrink-0 flex-col gap-3 border-t border-line bg-surface/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
        <p className="text-sm text-muted">
          {COPY.bulkEstimate} <span className="font-semibold text-lime">{formatPrice(estimate)}</span>
        </p>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-bold uppercase tracking-button text-muted transition hover:border-foreground hover:text-foreground"
          >
            {COPY.bulkCancel}
          </button>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button glow-neon transition hover:bg-neon"
          >
            {COPY.bulkSubmit}
          </button>
        </div>
      </div>
    </form>
  );
}
