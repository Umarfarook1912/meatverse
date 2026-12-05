'use client';

import { useRef } from 'react';
import Image from 'next/image';
import posthog from 'posthog-js';
import { COPY } from '@/constants/copy';
import type { PosterLightboxProps } from '@/types/components';

export function PosterLightbox({ src, alt, label }: PosterLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-button text-lime"
        onClick={() => {
          posthog.capture('menu_poster_opened');
          dialogRef.current?.showModal();
        }}
      >
        {label}
      </button>
      <dialog
        ref={dialogRef}
        className="m-auto max-h-[92vh] max-w-[92vw] bg-transparent p-0 text-foreground"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="animate-poster relative">
          <Image src={src} alt={alt} width={720} height={1100} className="max-h-[85vh] w-auto rounded-2xl object-contain" />
          <button
            type="button"
            className="absolute right-3 top-3 inline-flex min-h-11 items-center rounded-full bg-background px-4 text-sm font-bold uppercase tracking-button"
            onClick={() => dialogRef.current?.close()}
          >
            {COPY.closeBoard}
          </button>
        </div>
      </dialog>
    </>
  );
}
