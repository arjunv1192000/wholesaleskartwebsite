import type { Metadata } from "next";
import { ProductBrowser } from "@/features/catalog/components/product-browser";
import { fetchCollections, fetchProducts } from "@/features/catalog/api/catalog";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Products", description: "Shop Shopify-powered wholesale products with premium B2B buying flows." };

export default async function ProductsPage() {
  const [products, collections] = await Promise.all([fetchProducts(), fetchCollections()]);
  return (
    <>
      <PageHero eyebrow="Products" title="Premium wholesale, ready to order." description="Search, filter, sort, and refine case packs sourced through the Shopify Storefront API." />
      <ContentSection><ProductBrowser products={products} collections={collections} /></ContentSection>
    </>
  );
}
