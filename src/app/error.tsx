'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';

type ErrorPageProps = {
  reset: () => void;
};

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24">
      <Link
        href={ROUTES.home}
        className="mb-6 inline-flex min-h-11 items-center gap-1 text-sm font-semibold uppercase tracking-button text-lime transition hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden />
        {COPY.backHome}
      </Link>
      <h1 className="font-display text-5xl font-black uppercase italic leading-display">{COPY.errorTitle}</h1>
      <p className="mt-4 text-muted">{COPY.errorBody}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-neon-deep px-5 text-sm font-bold uppercase tracking-button"
      >
        {COPY.tryAgain}
      </button>
    </div>
  );
}
