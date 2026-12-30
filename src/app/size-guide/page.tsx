import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { SizeGuidePageClient } from "@/components/info/SizeGuidePageClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Size Guide",
  description:
    "Interactive Mamica Boutique size charts for maternity wear, ready-to-wear blouses, sarees, and jewellery in inches and centimetres.",
  path: "/size-guide",
});

export default function SizeGuidePage() {
  return (
    <div className="bg-white pb-20">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-14">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Size Guide", href: "/size-guide" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Size Guide
          </h1>
          <p className="mt-2.5 text-sm md:text-base text-[#474b43] font-light max-w-xl">
            Category-specific measurements with live conversion between inches and centimetres.
          </p>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-5 md:px-10 pt-10">
        <SizeGuidePageClient />
      </div>
    </div>
  );
}
