'use client';

import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FloatingAlien } from '@/components/about/FloatingAlien';
import { SpeechBubble } from '@/components/about/SpeechBubble';
import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { BackLink } from '@/components/shared/BackLink';
import { PageWidth } from '@/components/shared/PageWidth';
import { useLoaderReady } from '@/components/layout/LoaderProvider';
import { ABOUT_STORY } from '@/constants/about';
import { COPY } from '@/constants/copy';
import { ROUTES } from '@/constants/routes';

/** Cover page of the comic: title, quote and the hungry alien floating in space. */
export function StoryHero() {
  const reduce = useReducedMotion();
  const ready = useLoaderReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const alienY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[calc(100svh-4.5rem)] items-center py-12 md:py-16">
      <PageWidth className="grid items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
        <motion.div style={reduce ? undefined : { opacity: copyOpacity }}>
          <BackLink href={ROUTES.home} label={COPY.backHome} />
          <RevealGroup>
            <RevealItem>
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-lime">
                {COPY.aboutEyebrow} &middot; {COPY.aboutStoryEyebrow}
              </p>
              <p className="mt-3 font-display text-xl font-black uppercase italic leading-display text-foreground md:text-3xl">
                {COPY.aboutWelcome}
              </p>
              <DisplayTitle
                as="h1"
                className="mt-1 text-5xl md:text-7xl lg:text-8xl"
                lines={[
                  { text: COPY.aboutTitle1, accent: false },
                  { text: COPY.aboutTitle2, accent: true },
                ]}
              />
              <p className="mt-3 text-sm font-semibold text-lime md:mt-4 md:text-base">{COPY.aboutPassion}</p>
            </RevealItem>
            <RevealItem>
              <blockquote className="mt-6 max-w-2xl border-l-2 border-neon pl-4 font-display text-2xl font-black uppercase italic leading-display md:mt-8 md:pl-6 md:text-4xl">
                &ldquo;{COPY.aboutQuote}&rdquo;
              </blockquote>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{COPY.aboutIntro}</p>
            </RevealItem>
          </RevealGroup>
        </motion.div>
        <motion.div className="relative mx-auto w-40 sm:w-48 md:w-64 lg:w-72" style={reduce ? undefined : { y: alienY }}>
          <SpeechBubble
            text={ABOUT_STORY[0].bubble}
            kind="thought"
            show={ready}
            className="absolute left-[78%] top-0 z-10 w-max max-w-[7.5rem] text-sm md:left-auto md:right-full md:-top-6 md:mr-[-2rem] md:max-w-[12rem] md:text-xl"
          />
          <FloatingAlien sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 192px" priority />
        </motion.div>
      </PageWidth>
      <p className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
        {COPY.aboutScroll}
        <ChevronDown className="animate-float size-5 text-neon" aria-hidden />
      </p>
    </section>
  );
}
