import { ScrollProgress } from '@/components/about/ScrollProgress';
import { ScrollWords } from '@/components/about/ScrollWords';
import { StarField } from '@/components/about/StarField';
import { StoryHero } from '@/components/about/StoryHero';
import { StoryHighlights } from '@/components/about/StoryHighlights';
import { StoryPanel } from '@/components/about/StoryPanel';
import { SurfaceCard } from '@/components/shared/SurfaceCard';
import { ABOUT_STORY } from '@/constants/about';
import { COPY } from '@/constants/copy';
import { SITE } from '@/constants/site';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('About', SITE.tagline);

const [hungry, smell, landing, bite, joy, beyond] = ABOUT_STORY;

const BODY = 'max-w-xl text-base leading-relaxed text-muted md:text-lg';

export default function AboutPage() {
  return (
    <div className="relative isolate overflow-x-clip">
      <StarField />
      <ScrollProgress />
      <StoryHero />
      <StoryPanel beat={hungry} />
      <StoryPanel beat={smell} reverse alien="right">
        <p className={BODY}>{COPY.aboutOriginBody}</p>
      </StoryPanel>
      <StoryPanel beat={landing} steam>
        <p className={BODY}>{COPY.aboutRecipesBody}</p>
      </StoryPanel>
      <StoryPanel beat={bite} reverse steam>
        <ScrollWords
          text={COPY.aboutStoriesBody}
          className="font-display text-3xl font-black uppercase italic leading-display md:text-5xl"
        />
      </StoryPanel>
      <StoryPanel beat={joy} steam alien="left">
        <StoryHighlights />
      </StoryPanel>
      <StoryPanel beat={beyond} reverse>
        <SurfaceCard className="p-5 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{COPY.aboutWhyEyebrow}</p>
          <h3 className="mt-1 font-display text-2xl font-black uppercase italic leading-display md:text-4xl">{COPY.aboutWhyTitle}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{COPY.aboutWhyBody}</p>
        </SurfaceCard>
      </StoryPanel>
      <section className="pb-20 pt-4 text-center md:pb-28">
        <p className="mx-auto max-w-4xl px-4 font-display text-3xl font-black uppercase italic leading-display text-neon glow-text md:text-6xl">
          {COPY.aboutClosing}
        </p>
      </section>
    </div>
  );
}
