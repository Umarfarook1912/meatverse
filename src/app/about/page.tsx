import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { BackLink } from '@/components/shared/BackLink';
import { PageWidth } from '@/components/shared/PageWidth';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { pageMetadata } from '@/lib/seo/page-metadata';

const blocks = [
  { title: SITE.tagline, body: COPY.aboutTaglineBody },
  { title: SITE.halal, body: COPY.aboutHalalBody },
  { title: SITE.place, body: COPY.aboutShawayaBody },
] as const;

export const metadata = pageMetadata('About', SITE.tagline);

export default function AboutPage() {
  return (
    <PageWidth className="py-12 md:py-16 lg:py-16">
      <BackLink href={ROUTES.home} label={COPY.backHome} />
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutEyebrow}</p>
      <DisplayTitle as="h1" lines={[{ text: COPY.aboutTitle1, accent: false }, { text: COPY.aboutTitle2, accent: true }]} />
      <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-3">
        {blocks.map((block) => (
          <SurfaceCard key={block.title} className="p-6">
            <h2 className="font-display text-2xl font-black uppercase italic leading-display text-lime">{block.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base lg:text-base">{block.body}</p>
          </SurfaceCard>
        ))}
      </div>
      <SurfaceCard className="mt-4 p-6">
        <h2 className="font-display text-2xl font-black uppercase italic">Infused Shawaya</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted md:text-base lg:text-base">{COPY.aboutInfusedBody}</p>
      </SurfaceCard>
    </PageWidth>
  );
}
