import { ShopClient } from "@/components/shop/ShopClient";
import { PRODUCTS } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sale",
  description: "Shop seasonal offers and reduced pieces at Mamica Boutique.",
  path: "/sale",
});

export default function SalePage() {
  const saleProducts = PRODUCTS.filter(
    (p) => p.compareAtPrice && p.compareAtPrice > p.price
  );

  return (
    <ShopClient
      title="Sale & Offers"
      description="Selected sarees, jewellery sets, maternity dresses, and silk blouses at limited-time prices."
      products={saleProducts}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Sale", href: "/sale" },
      ]}
    />
  );
}
