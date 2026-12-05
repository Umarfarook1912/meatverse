'use client';

import { useId, useState, type FormEvent } from 'react';
import posthog from 'posthog-js';
import { useBulkOrder } from '@/components/order/BulkOrderProvider';
import { CONTACT_ENQUIRY_TYPES, type ContactEnquiryTypeId } from '@/constants/contact';
import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';
import { contactWhatsAppUrl } from '@/lib/contact/message';
import { validateContactEnquiry } from '@/lib/contact/validate';
import { restaurantLog } from '@/lib/posthog-log';
import { cn } from '@/lib/utils/cn';
import type { ContactEnquiryErrors, ContactEnquiryInput } from '@/types/contact';

const emptyForm = (): ContactEnquiryInput => ({
  name: '',
  phone: '',
  enquiryType: '',
  message: '',
});

const controlClass =
  'peer w-full rounded-2xl border bg-background/70 px-4 text-sm text-foreground outline-none transition focus:border-neon focus:shadow-[0_0_20px_rgba(255,43,43,0.22)]';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-neon" role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const formId = useId();
  const { open } = useBulkOrder();
  const [form, setForm] = useState<ContactEnquiryInput>(emptyForm);
  const [errors, setErrors] = useState<ContactEnquiryErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const setField = <K extends keyof ContactEnquiryInput>(key: K, value: ContactEnquiryInput[K]): void => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors = validateContactEnquiry(form);
    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone || nextErrors.message) {
      const formElement = event.currentTarget;
      requestAnimationFrame(() => {
        formElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    const enquiryType = form.enquiryType || 'unspecified';
    posthog.capture('contact_enquiry_submitted', {
      enquiry_type: enquiryType,
    });
    restaurantLog.info('Contact enquiry WhatsApp handoff started', {
      action: 'contact_enquiry_whatsapp_handoff',
      enquiry_type: enquiryType,
    });

    const url = contactWhatsAppUrl(form, CONTACT.whatsappHref);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.append(link);
    link.click();
    link.remove();
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <div
        className="relative overflow-hidden rounded-3xl border border-neon/40 bg-surface/80 p-6 shadow-[0_0_40px_rgba(255,43,43,0.14)] sm:p-8"
        role="status"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon to-transparent" aria-hidden />
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-neon">{COPY.contactEyebrow}</p>
        <h2 className="mt-3 font-display text-4xl font-black uppercase italic leading-display">{COPY.contactSuccessTitle}</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{COPY.contactSuccessBody}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button glow-neon transition hover:bg-neon"
          >
            {COPY.contactOpenWhatsApp}
          </a>
          <button
            type="button"
            onClick={() => {
              setSentUrl(null);
              setForm(emptyForm());
              setErrors({});
            }}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-bold uppercase tracking-button text-muted transition hover:border-foreground hover:text-foreground"
          >
            {COPY.contactSendAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-3xl border border-neon/40 bg-surface/80 p-5 shadow-[0_0_40px_rgba(255,43,43,0.14)] sm:p-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon to-transparent" aria-hidden />
      <div className="space-y-5">
        <div className="relative">
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder=" "
            value={form.name}
            onChange={(event) => setField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            className={cn(controlClass, 'min-h-14 pt-5 pb-2', errors.name ? 'border-neon' : 'border-line')}
          />
          <label
            htmlFor={`${formId}-name`}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[0.65rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-eyebrow peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-eyebrow"
          >
            {COPY.contactName}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.contactRequired}</span>
          </label>
          <FieldError id={`${formId}-name-error`} message={errors.name} />
        </div>
        <div className="relative">
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder=" "
            value={form.phone}
            onChange={(event) => setField('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            className={cn(controlClass, 'min-h-14 pt-5 pb-2', errors.phone ? 'border-neon' : 'border-line')}
          />
          <label
            htmlFor={`${formId}-phone`}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted transition-all peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[0.65rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-eyebrow peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-eyebrow"
          >
            {COPY.contactPhone}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.contactRequired}</span>
          </label>
          <FieldError id={`${formId}-phone-error`} message={errors.phone} />
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-foreground">
            {COPY.contactType} <span className="font-normal text-muted">({COPY.contactTypeHint})</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {CONTACT_ENQUIRY_TYPES.map((option) => {
              const selected = form.enquiryType === option.id;
              return (
                <label
                  key={option.id}
                  className={cn(
                    'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition',
                    selected
                      ? 'border-neon bg-neon-deep/80 text-foreground glow-neon'
                      : 'border-line bg-background/60 text-muted hover:border-neon/60 hover:text-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="enquiryType"
                    value={option.id}
                    checked={selected}
                    onChange={() => setField('enquiryType', option.id as ContactEnquiryTypeId)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </fieldset>
        <div className="relative">
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={5}
            placeholder=" "
            value={form.message}
            onChange={(event) => setField('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${formId}-message-error` : undefined}
            className={cn(controlClass, 'min-h-36 pt-6 pb-3', errors.message ? 'border-neon' : 'border-line')}
          />
          <label
            htmlFor={`${formId}-message`}
            className="pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all peer-focus:top-2.5 peer-focus:text-[0.65rem] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-eyebrow peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-[0.65rem] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-eyebrow"
          >
            {COPY.contactMessage}
            <span className="ml-1 text-neon" aria-hidden>
              *
            </span>
            <span className="sr-only">{COPY.contactRequired}</span>
          </label>
          <FieldError id={`${formId}-message-error`} message={errors.message} />
        </div>
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button glow-neon transition hover:bg-neon sm:w-auto"
        >
          {COPY.contactSubmit}
        </button>
        <button
          type="button"
          onClick={open}
          className="block text-left text-sm text-muted underline-offset-4 transition hover:text-neon hover:underline"
        >
          {COPY.contactBulkLink}
        </button>
      </div>
    </form>
  );
}
