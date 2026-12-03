import { Store } from 'lucide-react';
import { FieldError, RequiredMark, fieldClass } from '@/components/order/FormField';
import { COPY } from '@/constants/copy';
import { EVENT_TYPES } from '@/constants/order';
import { todayIsoDate } from '@/lib/order/date';
import { cn } from '@/lib/utils/cn';
import type { EnquiryErrors, EnquiryInput } from '@/types/order';

type BulkOrderFieldsProps = {
  formId: string;
  form: EnquiryInput;
  errors: EnquiryErrors;
  onChange: <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => void;
};

const labelClass = 'block text-sm font-medium';
const rowClass = 'grid gap-3 sm:grid-cols-2 sm:gap-4';
const borderOf = (error?: string): string => (error ? 'border-neon' : 'border-line');

export function BulkOrderFields({ formId, form, errors, onChange }: BulkOrderFieldsProps) {
  return (
    <>
      <div className={rowClass}>
        <label className={labelClass} htmlFor={`${formId}-name`}>
          {COPY.bulkName}
          <RequiredMark />
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => onChange('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            className={cn(fieldClass, borderOf(errors.name))}
          />
          <FieldError id={`${formId}-name-error`} message={errors.name} />
        </label>
        <label className={labelClass} htmlFor={`${formId}-phone`}>
          {COPY.bulkPhone}
          <RequiredMark />
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98765 43210"
            value={form.phone}
            onChange={(event) => onChange('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            className={cn(fieldClass, borderOf(errors.phone))}
          />
          <FieldError id={`${formId}-phone-error`} message={errors.phone} />
        </label>
      </div>
      <div className={rowClass}>
        <label className={labelClass} htmlFor={`${formId}-date`}>
          {COPY.bulkDate}
          <RequiredMark />
          <input
            id={`${formId}-date`}
            name="eventDate"
            type="date"
            min={todayIsoDate()}
            value={form.eventDate}
            onChange={(event) => onChange('eventDate', event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? `${formId}-date-error` : undefined}
            className={cn(fieldClass, 'scheme-dark', borderOf(errors.date))}
          />
          <FieldError id={`${formId}-date-error`} message={errors.date} />
        </label>
        <label className={labelClass} htmlFor={`${formId}-type`}>
          {COPY.bulkType}
          <select
            id={`${formId}-type`}
            name="eventType"
            value={form.eventType}
            onChange={(event) => onChange('eventType', event.target.value)}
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
      <label className={labelClass} htmlFor={`${formId}-guests`}>
        {COPY.bulkGuests}
        <input
          id={`${formId}-guests`}
          name="guests"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          value={form.guests}
          onChange={(event) => onChange('guests', event.target.value)}
          aria-invalid={Boolean(errors.guests)}
          aria-describedby={errors.guests ? `${formId}-guests-error` : undefined}
          className={cn(fieldClass, borderOf(errors.guests))}
        />
        <FieldError id={`${formId}-guests-error`} message={errors.guests} />
      </label>
      <div className="flex items-start gap-3 rounded-2xl border border-neon/40 bg-neon-deep/10 p-3">
        <Store className="mt-0.5 size-5 shrink-0 text-neon" aria-hidden />
        <div>
          <p className="text-sm font-semibold">{COPY.bulkPickupTitle}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">{COPY.bulkPickupBody}</p>
        </div>
      </div>
    </>
  );
}
