import { DisplayTitle } from '@/components/motion/DisplayTitle';
import { LoopVideo } from '@/components/shared/LoopVideo';
import { PageWidth } from '@/components/shared/PageWidth';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { ASSETS } from '@/constants/assets';
import { FRANCHISE_WHATSAPP_TEXT } from '@/constants/contact';
import { COPY } from '@/constants/copy';
import { CONTACT } from '@/constants/site';
import { pageMetadata } from '@/lib/seo/page-metadata';

export const metadata = pageMetadata('Franchise', COPY.franchiseBody);

const enquireHref = `${CONTACT.whatsappHref}?text=${encodeURIComponent(FRANCHISE_WHATSAPP_TEXT)}`;

export default function FranchisePage() {
  return (
    <section className="relative isolate flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <LoopVideo
          video={ASSETS.clips.zinger.video}
          poster={ASSETS.clips.zinger.poster}
          alt=""
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-background/35" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-neon to-transparent" />
      </div>
      <PageWidth className="relative flex flex-col items-center py-20 text-center lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neon">{COPY.franchiseEyebrow}</p>
        <div className="mt-5 max-w-4xl">
          <DisplayTitle
            as="h1"
            lines={[
              { text: COPY.franchiseTitle1, accent: false },
              { text: COPY.franchiseTitle2, accent: true },
            ]}
          />
        </div>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted lg:text-base">{COPY.franchiseBody}</p>
        <a
          href={enquireHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-14 items-center rounded-full bg-neon-deep px-8 text-sm font-bold uppercase tracking-button glow-neon transition hover:-translate-y-0.5 hover:bg-neon sm:text-base"
        >
          {COPY.franchiseCta}
        </a>
        <div className="mt-10">
          <SocialLinks />
        </div>
      </PageWidth>
    </section>
  );
}
