import { notFound } from 'next/navigation';
import { CategoryView } from '@/components/menu/CategoryView';
import { JsonLd } from '@/components/seo/JsonLd';
import { categoryPath, ROUTES } from '@/constants/routes';
import { BREADCRUMB_LABEL, PAGE_SEO } from '@/constants/seo';
import { MENU } from '@/data/menu';
import { getCategory } from '@/lib/menu/queries';
import { breadcrumbJsonLd, categoryJsonLd } from '@/lib/seo/json-ld';
import { categoryMetadata } from '@/lib/seo/category-seo';
import { pageMetadata } from '@/lib/seo/page-metadata';

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams(): { slug: string }[] {
  return MENU.map((category) => ({ slug: category.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return pageMetadata(PAGE_SEO.menu);
  return categoryMetadata(category);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: BREADCRUMB_LABEL.home, path: ROUTES.home },
    { name: BREADCRUMB_LABEL.menu, path: ROUTES.menu },
    { name: category.name, path: categoryPath(category.slug) },
  ]);

  return (
    <>
      <JsonLd data={[categoryJsonLd(category), breadcrumbs]} />
      <CategoryView category={category} />
    </>
  );
}
