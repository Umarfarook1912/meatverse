import type { Metadata } from 'next';
import { SITE } from '@/constants/site';

export function pageMetadata(title: string, description: string = SITE.tagline): Metadata {
  return {
    title: { absolute: `${title} · ${SITE.name}` },
    description,
  };
}
