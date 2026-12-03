import { COPY } from '@/constants/copy';

export const fieldClass =
  'mt-2 min-h-11 w-full rounded-2xl border bg-surface px-4 text-sm text-foreground outline-none transition focus:border-neon';

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-neon" role="alert">
      {message}
    </p>
  );
}

export function RequiredMark() {
  return (
    <>
      <span className="ml-1 text-neon" aria-hidden>
        *
      </span>
      <span className="sr-only">{COPY.bulkRequired}</span>
    </>
  );
}
