import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DETAILS } from '@/constants/copy';
import { cn } from '@/lib/utils/cn';
import type { ContactListProps } from '@/types/components';

const icons = {
  address: MapPin,
  hours: Clock,
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Instagram,
} as const;

function isExternal(href: string): boolean {
  return href.startsWith('http');
}

export function ContactList({ compact = false }: ContactListProps) {
  return (
    <dl className={cn(compact ? 'space-y-3 text-sm' : 'space-y-5')}>
      {CONTACT_DETAILS.map((item) => {
        const Icon = icons[item.id as keyof typeof icons] ?? MapPin;
        return (
          <div key={item.id} className="flex gap-3">
            <Icon className={cn('mt-0.5 shrink-0 text-neon', compact ? 'size-4' : 'size-5')} aria-hidden />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{item.label}</dt>
              <dd className={cn('mt-1 text-foreground', compact ? 'text-muted' : 'leading-relaxed')}>
                {item.href ? (
                  <a
                    href={item.href}
                    className="underline-offset-4 transition hover:text-neon hover:underline"
                    {...(isExternal(item.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
