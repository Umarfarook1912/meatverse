import { CategoryGrid } from '@/components/home/CategoryGrid';
import { ClosingCta } from '@/components/home/ClosingCta';
import { CrunchGallery } from '@/components/home/CrunchGallery';
import { Hero } from '@/components/home/Hero';
import { ShawayaLine } from '@/components/home/ShawayaLine';
import { SignatureStrip } from '@/components/home/SignatureStrip';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Home');

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureStrip />
      <CrunchGallery />
      <CategoryGrid />
      <ShawayaLine />
      <ClosingCta />
    </>
  );
}
