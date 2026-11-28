import Image from 'next/image';
import { HeroCopy } from '@/components/home/HeroCopy';
import { HeroStage } from '@/components/home/HeroStage';
import { PageWidth } from '@/components/shared/PageWidth';
import { ASSETS } from '@/constants/assets';

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-10 lg:py-6">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={ASSETS.hero.scene}
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-zoom object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-background/60 lg:bg-transparent lg:bg-linear-to-r lg:from-background lg:via-background/70 lg:to-background/5" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>
      <PageWidth className="grid items-center gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-2">
        <HeroCopy />
        <HeroStage />
      </PageWidth>
    </section>
  );
}
