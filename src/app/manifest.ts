import type { MetadataRoute } from 'next';
import { ASSETS } from '@/constants/assets';
import { ROUTES } from '@/constants/routes';
import { PAGE_SEO, THEME_COLOR } from '@/constants/seo';
import { SITE } from '@/constants/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: PAGE_SEO.home.description,
    start_url: ROUTES.home,
    display: 'standalone',
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    icons: [{ src: ASSETS.brand.icon, sizes: '256x256', type: 'image/png' }],
  };
}
