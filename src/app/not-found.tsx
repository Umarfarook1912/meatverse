import Link from 'next/link';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
  return (
    <PageWidth className="py-24">
      <h1 className="font-display text-5xl font-black uppercase italic leading-display">{COPY.notFoundTitle}</h1>
      <p className="mt-4 text-muted">{COPY.notFoundBody}</p>
      <Link href={ROUTES.home} className="mt-8 inline-flex min-h-11 items-center text-sm font-bold uppercase tracking-button text-lime">
        {COPY.backHome}
      </Link>
    </PageWidth>
  );
}
