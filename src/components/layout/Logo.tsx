import Image from 'next/image';
import Link from 'next/link';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';

export function Logo({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <Link href={ROUTES.home} className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2.5" aria-label={COPY.logoAlt}>
      <Image src={ASSETS.brand.mark} alt="" width={48} height={48} priority className="size-8 sm:size-12" />
      <span className="leading-none" aria-hidden>
        <span className="block font-display text-lg font-black uppercase tracking-wide sm:text-[1.75rem] md:text-xl lg:text-[1.75rem]">
          {SITE.nameUpper}
          <sup className="ml-0.5 text-[0.45em] font-bold">{'\u2122'}</sup>
        </span>
        {showTagline ? (
          <span className="mt-1 hidden text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-foreground/75 sm:text-[0.6rem] sm:tracking-[0.3em] lg:block">
            {SITE.tagline}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
