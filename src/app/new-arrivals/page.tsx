import { ShopClient } from "@/components/shop/ShopClient";
import { PRODUCTS } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "New Arrivals",
  description: "Fresh styles just in at Mamica Boutique — explore our latest UK arrivals.",
  path: "/new-arrivals",
});

export default function NewArrivalsPage() {
  const sortedNewest = [...PRODUCTS].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <ShopClient
      title="New Arrivals"
      description="Fresh styles, just in. Discover the newest additions to the Mamica Boutique wardrobe."
      products={sortedNewest}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "New Arrivals", href: "/new-arrivals" },
      ]}
    />
  );
}
