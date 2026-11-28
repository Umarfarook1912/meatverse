'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, User } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { MenuDropdown } from '@/components/layout/MenuDropdown';
import { MobileNav } from '@/components/layout/MobileNav';
import { PageWidth } from '@/components/shared/PageWidth';
import { OrderButton } from '@/components/shared/OrderButton';
import { COPY } from '@/constants/copy';
import { NAV_LINKS, REGISTER_LABEL } from '@/constants/nav';
import { ROUTES } from '@/constants/routes';
import { isActive } from '@/lib/nav/is-active';
import { cn } from '@/lib/utils/cn';

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md">
      <PageWidth className="flex h-18 items-center justify-between gap-3">
        <Logo />
        <nav className="ml-auto hidden lg:block" aria-label={COPY.primaryNav}>
          <ul className="flex items-center gap-5 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              if (link.href === ROUTES.menu) {
                return (
                  <li key={link.href}>
                    <MenuDropdown href={link.href} label={link.label} active={active} />
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center text-sm font-medium transition',
                      active ? 'text-neon' : 'text-foreground hover:text-neon',
                    )}
                  >
                    {link.label}
                    {active ? <span className="absolute inset-x-0 bottom-1.5 h-0.5 rounded-full bg-neon glow-neon" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4 lg:ml-2">
          <span className="hidden h-6 w-px bg-line lg:block" aria-hidden />
          <Link
            href={ROUTES.register}
            className="hidden min-h-11 items-center gap-2 text-sm font-medium text-foreground transition hover:text-neon md:inline-flex"
          >
            <User className="size-5" aria-hidden />
            {REGISTER_LABEL}
          </Link>
          <span className="hidden h-6 w-px bg-line md:block" aria-hidden />
          <OrderButton variant="outline" />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenPath(pathname)}
          >
            <Menu className="size-5" aria-hidden />
            <span className="sr-only">{COPY.openMenu}</span>
          </button>
        </div>
      </PageWidth>
      <MobileNav open={open} pathname={pathname} onClose={() => setOpenPath(null)} />
    </header>
  );
}
