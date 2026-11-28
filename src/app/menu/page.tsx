import { MenuExplorer } from '@/components/menu/MenuExplorer';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { PageWidth } from '@/components/shared/PageWidth';
import { COPY } from '@/constants/copy';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Menu', 'Bold crunch. Juicy punch.');

export default function MenuPage() {
  return (
    <PageWidth className="py-12 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.menuEyebrow}</p>
      <DisplayTitle as="h1" lines={[{ text: COPY.menuTitle1, accent: false }, { text: COPY.menuTitle2, accent: true }]} />
      <div className="mt-8">
        <MenuExplorer />
      </div>
    </PageWidth>
  );
}
