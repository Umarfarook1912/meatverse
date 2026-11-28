'use client';

import { useId, useMemo, useState, type FormEvent } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { COPY } from '@/constants/copy';
import { EVENT_TYPES, FULFILMENT_OPTIONS, type FulfilmentId } from '@/constants/order';
import { CONTACT } from '@/constants/site';
import { formatPrice } from '@/lib/menu/format-price';
import { todayIsoDate } from '@/lib/order/date';
import { getOrderableItems, type OrderableItem } from '@/lib/order/items';
import { whatsappEnquiryUrl } from '@/lib/order/message';
import { hasEnquiryErrors, validateEnquiry } from '@/lib/order/validate';
import { cn } from '@/lib/utils/cn';
import type { EnquiryErrors, EnquiryInput, EnquiryItemInput } from '@/types/order';

type BulkOrderFormProps = {
  onCancel: () => void;
};

function newRow(): EnquiryItemInput {
  return { key: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, itemId: '', qty: '1' };
}

const emptyForm = (): EnquiryInput => ({
  name: '',
  phone: '',
  eventDate: '',
  eventType: '',
  guests: '',
  fulfilment: '',
  address: '',
  items: [newRow()],
  notes: '',
});

const fieldClass =
  'mt-2 min-h-11 w-full rounded-2xl border bg-surface px-4 text-sm text-foreground outline-none transition focus:border-neon';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-neon" role="alert">
      {message}
    </p>
  );
}

export function BulkOrderForm({ onCancel }: BulkOrderFormProps) {
  const formId = useId();
  const catalog = useMemo(() => getOrderableItems(), []);
  const groups = useMemo(() => {
    const map = new Map<string, OrderableItem[]>();
    for (const item of catalog) {
      const list = map.get(item.category);
      if (list) list.push(item);
      else map.set(item.category, [item]);
    }
    return [...map.entries()];
  }, [catalog]);

  const [form, setForm] = useState<EnquiryInput>(emptyForm);
  const [errors, setErrors] = useState<EnquiryErrors>({ items: [] });

  const estimate = form.items.reduce((sum, row) => {
    const item = catalog.find((entry) => entry.id === row.itemId);
    const qty = Number(row.qty);
    if (!item || !Number.isFinite(qty) || qty < 1) return sum;
    return sum + item.priceInr * qty;
  }, 0);

  const setField = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]): void => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key === 'eventDate' ? 'date' : key]: undefined }));
  };

  const setItem = (key: string, patch: Partial<EnquiryItemInput>): void => {
    setForm((current) => ({
      ...current,
      items: current.items.map((row) => (row.key === key ? { ...row, ...patch } : row)),
    }));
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
        invalid?.focus();
      });
      return;
    }
    const url = whatsappEnquiryUrl(form, CONTACT.whatsappHref);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.append(link);
    link.click();
    link.remove();
    onCancel();
  };

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={handleSubmit}>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:space-y-4 sm:px-6 sm:py-5">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <label className="block text-sm font-medium" htmlFor={`${formId}-name`}>
            {COPY.bulkName}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.bulkRequired}</span>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => setField('name', event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${formId}-name-error` : undefined}
              className={cn(fieldClass, errors.name ? 'border-neon' : 'border-line')}
            />
            <FieldError id={`${formId}-name-error`} message={errors.name} />
          </label>
          <label className="block text-sm font-medium" htmlFor={`${formId}-phone`}>
            {COPY.bulkPhone}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.bulkRequired}</span>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              value={form.phone}
              onChange={(event) => setField('phone', event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
              className={cn(fieldClass, errors.phone ? 'border-neon' : 'border-line')}
            />
            <FieldError id={`${formId}-phone-error`} message={errors.phone} />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <label className="block text-sm font-medium" htmlFor={`${formId}-date`}>
            {COPY.bulkDate}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.bulkRequired}</span>
            <input
              id={`${formId}-date`}
              name="eventDate"
              type="date"
              min={todayIsoDate()}
              value={form.eventDate}
              onChange={(event) => setField('eventDate', event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? `${formId}-date-error` : undefined}
              className={cn(fieldClass, 'scheme-dark', errors.date ? 'border-neon' : 'border-line')}
            />
            <FieldError id={`${formId}-date-error`} message={errors.date} />
          </label>
          <label className="block text-sm font-medium" htmlFor={`${formId}-type`}>
            {COPY.bulkType}
            <select
              id={`${formId}-type`}
              name="eventType"
              value={form.eventType}
              onChange={(event) => setField('eventType', event.target.value)}
              className={cn(fieldClass, 'border-line')}
            >
              <option value="">{COPY.bulkTypePlaceholder}</option>
              {EVENT_TYPES.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <label className="block text-sm font-medium" htmlFor={`${formId}-guests`}>
            {COPY.bulkGuests}
            <input
              id={`${formId}-guests`}
              name="guests"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={form.guests}
              onChange={(event) => setField('guests', event.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? `${formId}-guests-error` : undefined}
              className={cn(fieldClass, errors.guests ? 'border-neon' : 'border-line')}
            />
            <FieldError id={`${formId}-guests-error`} message={errors.guests} />
          </label>
          <fieldset>
            <legend className="text-sm font-medium">{COPY.bulkFulfilment}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {FULFILMENT_OPTIONS.map((option) => {
                const selected = form.fulfilment === option.id;
                return (
                  <label
                    key={option.id}
                    className={cn(
                      'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3 text-sm font-medium transition sm:px-4',
                      selected ? 'border-neon bg-neon-deep/80 text-foreground glow-neon' : 'border-line bg-surface text-muted hover:border-neon/60 hover:text-foreground',
                    )}
                  >
                    <input
                      type="radio"
                      name="fulfilment"
                      value={option.id}
                      checked={selected}
                      onChange={() => setField('fulfilment', option.id as FulfilmentId)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
        {form.fulfilment === 'delivery' ? (
          <label className="block text-sm font-medium" htmlFor={`${formId}-address`}>
            {COPY.bulkAddress}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.bulkRequired}</span>
            <textarea
              id={`${formId}-address`}
              name="address"
              rows={2}
              autoComplete="street-address"
              value={form.address}
              onChange={(event) => setField('address', event.target.value)}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? `${formId}-address-error` : undefined}
              className={cn(fieldClass, 'rounded-2xl py-3', errors.address ? 'border-neon' : 'border-line')}
            />
            <FieldError id={`${formId}-address-error`} message={errors.address} />
          </label>
        ) : null}
        <fieldset>
          <legend className="text-sm font-medium">{COPY.bulkItems}</legend>
          {errors.itemsMissing ? <FieldError id={`${formId}-items-error`} message={errors.itemsMissing} /> : null}
          <div className="mt-3 space-y-3">
            {form.items.map((row, index) => {
              const itemError = errors.items[index]?.item;
              const qtyError = errors.items[index]?.qty;
              return (
                <div key={row.key} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface/60 p-3 sm:flex-row sm:items-start">
                  <label className="block min-w-0 flex-1 text-sm font-medium" htmlFor={`${formId}-item-${row.key}`}>
                    <span className="sr-only">Item {index + 1}</span>
                    <select
                      id={`${formId}-item-${row.key}`}
                      value={row.itemId}
                      onChange={(event) => setItem(row.key, { itemId: event.target.value })}
                      aria-invalid={Boolean(itemError)}
                      aria-describedby={itemError ? `${formId}-item-${row.key}-error` : undefined}
                      className={cn(fieldClass, 'mt-0', itemError ? 'border-neon' : 'border-line')}
                    >
                      <option value="">{COPY.bulkItemPlaceholder}</option>
                      {groups.map(([category, items]) => (
                        <optgroup key={category} label={category}>
                          {items.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} ({formatPrice(item.priceInr)})
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <FieldError id={`${formId}-item-${row.key}-error`} message={itemError} />
                  </label>
                  <div className="flex items-start gap-2">
                    <label className="block text-sm font-medium" htmlFor={`${formId}-qty-${row.key}`}>
                      <span className="sr-only">{COPY.bulkQty}</span>
                      <span className="inline-flex overflow-hidden rounded-full border border-line bg-background">
                        <button
                          type="button"
                          className="inline-flex size-11 items-center justify-center text-muted hover:text-foreground"
                          onClick={() => setItem(row.key, { qty: String(Math.max(1, Number(row.qty || 1) - 1)) })}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-4" aria-hidden />
                        </button>
                        <input
                          id={`${formId}-qty-${row.key}`}
                          type="number"
                          inputMode="numeric"
                          min={1}
                          step={1}
                          value={row.qty}
                          onChange={(event) => setItem(row.key, { qty: event.target.value })}
                          aria-invalid={Boolean(qtyError)}
                          aria-describedby={qtyError ? `${formId}-qty-${row.key}-error` : undefined}
                          className={cn(
                            'h-11 w-14 border-x border-line bg-transparent text-center text-sm outline-none',
                            qtyError ? 'text-neon' : 'text-foreground',
                          )}
                        />
                        <button
                          type="button"
                          className="inline-flex size-11 items-center justify-center text-muted hover:text-foreground"
                          onClick={() => setItem(row.key, { qty: String(Math.min(9999, Number(row.qty || 0) + 1)) })}
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-4" aria-hidden />
                        </button>
                      </span>
                      <FieldError id={`${formId}-qty-${row.key}-error`} message={qtyError} />
                    </label>
                    {form.items.length > 1 ? (
                      <button
                        type="button"
                        className="inline-flex size-11 items-center justify-center rounded-full text-muted transition hover:text-neon"
                        onClick={() =>
                          setForm((current) => ({ ...current, items: current.items.filter((item) => item.key !== row.key) }))
                        }
                        aria-label={COPY.bulkRemoveItem}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-lime transition hover:text-foreground"
            onClick={() => setForm((current) => ({ ...current, items: [...current.items, newRow()] }))}
          >
            <Plus className="size-4" aria-hidden />
            {COPY.bulkAddItem}
          </button>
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
          {COPY.bulkEstimate}{' '}
          <span className="font-semibold text-lime">{formatPrice(estimate)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-bold uppercase tracking-button text-muted transition hover:border-foreground hover:text-foreground"
          >
            {COPY.bulkCancel}
          </button>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button glow-neon transition hover:bg-neon"
          >
            {COPY.bulkSubmit}
          </button>
        </div>
      </div>
    </form>
  );
}
