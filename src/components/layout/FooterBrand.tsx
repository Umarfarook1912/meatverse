import { ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { CONTACT, SITE } from '@/constants/site';

export function FooterBrand({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-col items-start gap-3 md:gap-4">
        <Logo showTagline={false} />
        <p className="font-display text-lg font-black uppercase italic leading-display text-foreground md:text-2xl">{SITE.tagline}</p>
        <p className="inline-flex items-center gap-2 rounded-full border border-lime/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-eyebrow text-lime">
          <ShieldCheck className="size-4" aria-hidden />
          {SITE.halal}
        </p>
        <p className="hidden max-w-sm text-sm leading-relaxed text-muted md:block">{CONTACT.about}</p>
      </div>
    </div>
  );
}
