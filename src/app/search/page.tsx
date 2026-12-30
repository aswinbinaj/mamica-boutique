import { Breadcrumbs } from "@/components/shop/Breadcrumbs";
import { SearchResultsClient } from "@/components/shop/SearchResultsClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Search Results",
  description: "Search Mamica Boutique for sarees, jewellery, maternity wear, and blouses.",
  path: "/search",
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  return (
    <div className="bg-white min-h-[70vh]">
      <div className="bg-[#fbf9f4] border-b border-[#ece7db] py-10 md:py-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Search", href: "/search" },
            ]}
          />
          <h1 className="mt-4 font-display text-4xl md:text-5xl text-[#16201a]">
            Search Boutique
          </h1>
        </div>
      </div>
      <SearchResultsClient initialQuery={q} />
    </div>
  );
}
