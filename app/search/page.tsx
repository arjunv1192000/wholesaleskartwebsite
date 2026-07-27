import type { Metadata } from "next";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { fetchProducts } from "@/features/catalog/api/catalog";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Search", description: "Search wholesale products and curated B2B assortments." };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const products = await fetchProducts(params.q);
  return (
    <>
      <PageHero eyebrow="Search" title="Find the right wholesale product faster." description="Search by product name, category, vendor, or launch theme." />
      <ContentSection>
        <form action="/search" className="mb-8 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="q">Search products</label>
          <Input id="q" name="q" defaultValue={params.q} placeholder="Search products" className="h-12" />
          <Button type="submit" size="lg"><Search className="h-5 w-5" /> Search</Button>
        </form>
        <ProductGrid products={products} />
      </ContentSection>
    </>
  );
}
