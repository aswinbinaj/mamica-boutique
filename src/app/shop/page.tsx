import { ShopClient } from "@/components/shop/ShopClient";
import { PRODUCTS } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Shop All Collections",
  description:
    "Explore Mamica Boutique's full curated wardrobe of sarees, antique gold jewellery, maternity dresses, and ready-to-wear silk blouses.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <ShopClient
      title="Shop All Collections"
      description="Thoughtfully curated clothing and heritage jewellery selected for UK customers — from everyday comfort to festive occasions."
      products={PRODUCTS}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
      ]}
    />
  );
}
