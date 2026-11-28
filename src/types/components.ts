import type { ReactNode } from 'react';
import type { MenuCategory, MenuItem, TitleLine } from '@/types/menu';
import type { FormField } from '@/types/site';

export type PageWidthProps = {
  children: ReactNode;
  className?: string;
};

export type RevealProps = {
  children: ReactNode;
  className?: string;
};

export type DisplayTitleProps = {
  lines: readonly TitleLine[];
  size?: 'hero' | 'section';
  as?: 'h1' | 'h2';
};

export type OrderButtonProps = {
  withChevron?: boolean;
};

export type PosterLightboxProps = {
  src: string;
  alt: string;
  label: string;
};

export type MenuCardProps = {
  category: MenuCategory;
};

export type PriceListProps = {
  items: readonly MenuItem[];
  addons?: readonly MenuItem[];
};

export type StaticFormProps = {
  fields: readonly FormField[];
  submitLabel: string;
  notice: string;
};

export type SurfaceCardProps = {
  children: ReactNode;
  className?: string;
};
