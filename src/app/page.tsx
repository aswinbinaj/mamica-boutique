import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { TrustRow } from "@/components/home/TrustRow";
import { EditorialProductGrid } from "@/components/home/EditorialProductGrid";
import { FestiveEditBanner } from "@/components/home/FestiveEditBanner";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { getBestsellers, getNewArrivals } from "@/data/products";
import { buildMetadata } from "@/lib/seo";
import { STORE_CONFIG } from "@/config/store";

export const metadata = buildMetadata({
  title: STORE_CONFIG.brandName,
  description: STORE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  const newArrivals = getNewArrivals(4);
  const bestsellers = getBestsellers(4);

  return (
    <>
      <HeroBanner />
      <CategoryShowcase />
      <TrustRow />
      <EditorialProductGrid
        title="New Arrivals"
        subtitle="Fresh styles, just in"
        products={newArrivals}
        viewAllHref="/new-arrivals"
        viewAllLabel="View All"
        tinted
      />
      <FestiveEditBanner />
      <EditorialProductGrid
        title="Bestsellers"
        subtitle="Pieces our customers love"
        products={bestsellers}
        viewAllHref="/featured"
        viewAllLabel="View All"
      />
      <NewsletterSection />
    </>
  );
}
