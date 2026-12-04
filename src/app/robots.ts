import type { MetadataRoute } from 'next';
import { ROUTES } from '@/constants/routes';
import { SITE_URL } from '@/constants/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [ROUTES.register] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
