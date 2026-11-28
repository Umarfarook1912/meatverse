import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ClosingCta } from '@/components/home/ClosingCta';
import { CrunchGallery } from '@/components/home/CrunchGallery';
import { Hero } from '@/components/home/Hero';
import { Marquee } from '@/components/home/Marquee';
import { ShawayaLine } from '@/components/home/ShawayaLine';
import { VisitUs } from '@/components/home/VisitUs';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Home');

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <CrunchGallery />
      <CategoryGrid />
      <ShawayaLine />
      <VisitUs />
      <ClosingCta />
    </>
  );
}
