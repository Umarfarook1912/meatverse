import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DETAILS } from '@/constants/copy';
import { cn } from '@/lib/utils/cn';

const icons = {
  address: MapPin,
  hours: Clock,
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Instagram,
  email: Mail,
} as const;

function isExternal(href: string): boolean {
  return href.startsWith('http');
}

export function ContactList({ className, omitIds = [] }: { className?: string; omitIds?: string[] }) {
  return (
    <dl className={cn('space-y-5', className)}>
      {CONTACT_DETAILS.filter((item) => !omitIds.includes(item.id)).map((item) => {
        const Icon = icons[item.id as keyof typeof icons] ?? MapPin;
        return (
          <div key={item.id} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-neon" aria-hidden />
            <div>
              <dt className="text-xs font-semibold uppercase tracking-eyebrow text-lime">{item.label}</dt>
              <dd className="mt-1 leading-relaxed text-foreground">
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
