import Script from 'next/script';
import { GA4_ID } from '@/constants/seo';

const GTAG_SRC = 'https://www.googletagmanager.com/gtag/js';

/** Same production-only rule as Tag Manager, so local development is never measured. */
const enabled = process.env.NODE_ENV === 'production' && GA4_ID.length > 0;

/** Google Analytics 4 via gtag.js. Render once inside <body>. */
export function GoogleAnalytics() {
  if (!enabled) return null;

  return (
    <>
      <Script id="ga4-loader" src={`${GTAG_SRC}?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="ga4-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA4_ID)});`}
      </Script>
    </>
  );
}
