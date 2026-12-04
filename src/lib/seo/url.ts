import { SITE_URL } from '@/constants/seo';

/** Turns a site path or a media URL into an absolute URL. Absolute inputs pass through untouched. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
