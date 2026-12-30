import { ShopClient } from "@/components/shop/ShopClient";
import { getFeaturedProducts } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Featured & Bestsellers",
  description:
    "Discover Mamica Boutique's most-loved sarees, festive jewellery sets, and embroidered silk blouses.",
  path: "/featured",
});

export default function FeaturedPage() {
  return (
    <ShopClient
      title="Featured & The Festive Edit"
      description="Our most-coveted silhouettes and jewellery sets curated for celebrations, weddings, and elevated everyday wear."
      products={getFeaturedProducts()}
      breadcrumbs={[
        { name: "Home", href: "/" },
        { name: "Featured", href: "/featured" },
      ]}
    />
  );
}
