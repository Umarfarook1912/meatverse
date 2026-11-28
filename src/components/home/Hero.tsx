import { HeroCopy } from '@/components/home/HeroCopy';
import { HeroStage } from '@/components/home/HeroStage';
import { PageWidth } from '@/components/shared/PageWidth';

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-12 lg:py-0">
      <PageWidth className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">
        <HeroCopy />
        <HeroStage />
      </PageWidth>
    </section>
  );
}
