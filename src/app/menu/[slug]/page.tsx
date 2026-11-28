import { notFound } from 'next/navigation';
import { CategoryView } from '@/components/menu/CategoryView';
import { MENU } from '@/data/menu';
import { getCategory } from '@/lib/menu/queries';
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
  if (!category) return pageMetadata('Menu');
  return pageMetadata(category.name, category.hook);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  return <CategoryView category={category} />;
}
