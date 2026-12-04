import Image from 'next/image';
import { HeroCopy } from '@/components/home/HeroCopy';
import { MobileHero } from '@/components/home/MobileHero';
import { HeroStage } from '@/components/home/HeroStage';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';
import { HOME_H1 } from '@/constants/seo';

export function Hero() {
  return (
    <>
      <h1 className="sr-only">{HOME_H1}</h1>
      <MobileHero />
      <section className="relative isolate hidden items-center overflow-hidden py-8 md:flex md:min-h-[calc(100svh-4.5rem)] md:py-6 lg:min-h-[calc(100svh-4.5rem)] lg:py-6">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={ASSETS.hero.scene}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="animate-zoom object-cover object-center md:object-[70%_center] lg:object-[70%_center]"
        />
        <div className="absolute inset-0 bg-background/75 md:bg-transparent md:bg-linear-to-r md:from-background md:via-background/70 md:to-background/5 lg:bg-transparent lg:bg-linear-to-r lg:from-background lg:via-background/70 lg:to-background/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>
      <PageWidth className="grid items-center gap-8 md:grid-cols-[1fr_1.15fr] md:gap-2 lg:grid-cols-[1fr_1.15fr] lg:gap-2">
        <HeroCopy />
        <HeroStage />
      </PageWidth>
    </section>
    </>
  );
}
