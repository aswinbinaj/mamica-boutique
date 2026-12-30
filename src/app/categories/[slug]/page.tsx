import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ShopClient } from "@/components/shop/ShopClient";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return buildMetadata({ title: "Collection Not Found", description: "" });
  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/categories/${category.slug}`,
    image: category.image,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <ShopClient
      title={category.name}
      description={category.description}
      products={products}
      activeCategorySlug={category.slug}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Categories", href: "/categories" },
        { name: category.name, href: `/categories/${category.slug}` },
      ]}
    />
  );
}
