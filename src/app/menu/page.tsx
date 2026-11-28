import { MenuExplorer } from '@/components/menu/MenuExplorer';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { BackLink } from '@/components/shared/BackLink';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Menu', 'Bold crunch. Juicy punch.');

export default function MenuPage() {
  return (
    <PageWidth className="py-12 md:py-16 lg:py-16">
      <BackLink href={ROUTES.home} label={COPY.backHome} />
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.menuEyebrow}</p>
      <DisplayTitle as="h1" lines={[{ text: COPY.menuTitle1, accent: false }, { text: COPY.menuTitle2, accent: true }]} />
      <div className="mt-8">
        <MenuExplorer />
      </div>
    </PageWidth>
  );
}
