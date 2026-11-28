import Image from 'next/image';
import Link from 'next/link';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';

export function Logo() {
  return (
    <Link href={ROUTES.home} className="inline-flex shrink-0">
      <Image
        src={ASSETS.brand.wordmark}
        alt={COPY.logoAlt}
        width={72}
        height={72}
        priority
        className="size-14 object-contain sm:size-16"
      />
    </Link>
  );
}
