import { CupSoda, Drumstick, Flame, IceCreamCone, Sparkles, type LucideIcon } from 'lucide-react';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { BackLink } from '@/components/shared/BackLink';
import { PageWidth } from '@/components/shared/PageWidth';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { ABOUT_HIGHLIGHTS, type AboutHighlightId } from '@/constants/about';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { pageMetadata } from '@/lib/seo/page-metadata';

const ICONS: Record<AboutHighlightId, LucideIcon> = {
  shawaya: Flame,
  infused: Sparkles,
  beverages: CupSoda,
  chicken: Drumstick,
  desserts: IceCreamCone,
};

export const metadata = pageMetadata('About', SITE.tagline);

export default function AboutPage() {
  return (
    <PageWidth className="py-12 md:py-16 lg:py-16">
      <BackLink href={ROUTES.home} label={COPY.backHome} />
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutEyebrow}</p>
      <DisplayTitle as="h1" lines={[{ text: COPY.aboutTitle1, accent: false }, { text: COPY.aboutTitle2, accent: true }]} />
      <blockquote className="mt-8 max-w-3xl border-l-2 border-neon pl-4 font-display text-2xl font-black uppercase italic leading-display md:pl-6 md:text-4xl">
        &ldquo;{COPY.aboutQuote}&rdquo;
      </blockquote>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base lg:text-base">{COPY.aboutStory}</p>
      <SurfaceCard className="mt-10 p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutWhyEyebrow}</p>
        <h2 className="mt-1 font-display text-3xl font-black uppercase italic leading-display md:text-4xl">{COPY.aboutWhyTitle}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted md:text-base lg:text-base">{COPY.aboutWhyBody}</p>
      </SurfaceCard>
      <h2 className="mt-10 text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutHighlightsLabel}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {ABOUT_HIGHLIGHTS.map((item) => {
          const Icon = ICONS[item.id];
          return (
            <li key={item.id}>
              <SurfaceCard className="flex h-full gap-4 p-5">
                <Icon className="mt-0.5 size-6 shrink-0 text-neon" aria-hidden />
                <div>
                  <h3 className="font-display text-xl font-black uppercase italic leading-display">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              </SurfaceCard>
            </li>
          );
        })}
      </ul>
    </PageWidth>
  );
}
