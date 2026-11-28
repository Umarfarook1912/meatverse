'use client';

import type { FormEvent } from 'react';
import type { StaticFormProps } from '@/types/components';

export function StaticForm({ fields, submitLabel, notice }: StaticFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} aria-describedby="form-notice">
      <p id="form-notice" className="text-sm text-lime">
        {notice}
      </p>
      {fields.map((field) => (
        <label key={field.id} className="block text-sm font-medium" htmlFor={field.id}>
          {field.label}
          {field.type === 'textarea' ? (
            <textarea
              id={field.id}
              name={field.id}
              rows={4}
              autoComplete={field.autoComplete}
              className="mt-2 w-full rounded-2xl border border-line bg-surface px-4 py-3 text-foreground"
            />
          ) : (
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              autoComplete={field.autoComplete}
              className="mt-2 min-h-11 w-full rounded-full border border-line bg-surface px-4 text-foreground"
            />
          )}
        </label>
      ))}
      <button
        type="button"
        disabled
        className="inline-flex min-h-11 cursor-not-allowed items-center rounded-full border border-lime px-5 text-sm font-bold uppercase tracking-button text-lime opacity-70"
      >
        {submitLabel}
      </button>
    </form>
  );
}
