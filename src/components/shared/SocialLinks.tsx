import { Phone } from 'lucide-react';
import { COPY } from '@/constants/copy';
import { CALL_LINK, SOCIAL_LINKS, type SocialId } from '@/constants/social';
import { cn } from '@/lib/utils/cn';
import type { ComponentType, SVGProps } from 'react';

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.93.56 3.73 1.54 5.26L2 22l5.05-1.64a10 10 0 0 0 4.99 1.27h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2m0 17.96h-.01a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-3 .97.98-2.88-.19-.3a8.07 8.07 0 0 1-1.25-4.35c0-4.48 3.67-8.13 8.18-8.13 4.36 0 7.91 3.13 8.16 7.45v.68c-.25 4.32-3.8 7.88-8.16 7.88m4.48-6.09c-.25-.12-1.45-.71-1.67-.8-.22-.08-.38-.12-.54.13-.16.24-.62.79-.76.95-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.21-.73-.65-1.22-1.44-1.36-1.69-.14-.24-.02-.37.11-.49.11-.11.25-.28.37-.42.12-.14.16-.24.25-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.39-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.59 4.1 3.62.57.25 1.02.4 1.37.51.57.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28" />
    </svg>
  );
}

function MapsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21s6.5-5.2 6.5-11A6.5 6.5 0 0 0 5.5 10C5.5 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

const ICONS: Record<SocialId, ComponentType<{ className?: string }>> = {
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
  maps: MapsIcon,
  call: Phone,
};

type SocialLinksProps = {
  className?: string;
  size?: 'md' | 'sm';
  withCall?: boolean;
};

export function SocialLinks({ className, size = 'md', withCall = false }: SocialLinksProps) {
  const links = withCall ? [CALL_LINK, ...SOCIAL_LINKS] : SOCIAL_LINKS;

  return (
    <ul className={cn('flex items-center gap-2', className)} aria-label={COPY.socialNav}>
      {links.map((link) => {
        const Icon = ICONS[link.id];
        return (
          <li key={link.id}>
            <a
              href={link.href}
              {...(link.id === 'call' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              aria-label={link.label}
              className={cn(
                'inline-flex items-center justify-center rounded-full border border-line text-foreground transition duration-300 hover:border-neon hover:text-neon hover:glow-neon',
                size === 'sm' ? 'size-10' : 'size-11',
              )}
            >
              <Icon className={size === 'sm' ? 'size-4' : 'size-5'} aria-hidden />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
