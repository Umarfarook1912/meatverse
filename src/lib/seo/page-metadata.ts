import type { Metadata } from 'next';
import { SEO_IMAGE, SEO_LOCALE } from '@/constants/seo';
import { SITE } from '@/constants/site';
import { absoluteUrl } from '@/lib/seo/url';
import type { PageMetadataInput } from '@/types/seo';

/**
 * Per-page metadata: title, description, canonical, Open Graph, Twitter and robots.
 * A page-level openGraph replaces the layout default, so every field is set here.
 */
export function pageMetadata({ title, description, path, image = SEO_IMAGE, noIndex = false }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      locale: SEO_LOCALE,
      title,
      description,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}
