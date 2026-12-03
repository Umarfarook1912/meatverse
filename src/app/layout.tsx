import type { Metadata } from 'next';
import { Barlow_Condensed, Inter } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { LoaderProvider } from '@/components/layout/LoaderProvider';
import { LogoLoader } from '@/components/layout/LogoLoader';
import { BulkOrderProvider } from '@/components/order/BulkOrderProvider';
import { ASSETS } from '@/constants/assets';
import { COPY } from '@/constants/copy';
import { SITE } from '@/constants/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-barlow',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.tagline,
  icons: {
    icon: [{ url: ASSETS.brand.icon, type: 'image/png', sizes: '256x256' }],
    apple: ASSETS.brand.icon,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-lime focus:px-4 focus:py-2 focus:text-background"
        >
          {COPY.skip}
        </a>
        <BulkOrderProvider>
          <LoaderProvider>
            <LogoLoader />
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </LoaderProvider>
        </BulkOrderProvider>
      </body>
    </html>
  );
}
