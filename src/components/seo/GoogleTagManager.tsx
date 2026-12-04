import Script from 'next/script';
import { GTM_ID } from '@/constants/seo';

const GTM_ORIGIN = 'https://www.googletagmanager.com';

/** Only production traffic is measured, so local development never pollutes the analytics data. */
const enabled = process.env.NODE_ENV === 'production' && GTM_ID.length > 0;

/** Standard GTM loader. Render once inside <body>. */
export function GtmScript() {
  if (!enabled) return null;

  const loader = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='${GTM_ORIGIN}/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`;

  return (
    <Script id="gtm-loader" strategy="afterInteractive">
      {loader}
    </Script>
  );
}

/** Fallback for visitors with JavaScript turned off. Render as the first child of <body>. */
export function GtmNoScript() {
  if (!enabled) return null;

  return (
    <noscript>
      <iframe
        src={`${GTM_ORIGIN}/ns.html?id=${GTM_ID}`}
        title="Google Tag Manager"
        height="0"
        width="0"
        className="invisible hidden"
      />
    </noscript>
  );
}
