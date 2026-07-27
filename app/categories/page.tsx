import type { Metadata } from "next";
import { CategoryGrid } from "@/features/catalog/components/category-grid";
import { fetchCollections } from "@/features/catalog/api/catalog";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Categories", description: "Browse premium wholesale categories and curated B2B assortments." };

export default async function CategoriesPage() {
  const collections = await fetchCollections();
  return (
    <>
      <PageHero eyebrow="Categories" title="Assortments designed for fast retail decisions." description="Explore wholesale categories with clean pack sizing, premium positioning, and room for your brand to grow." />
      <ContentSection><CategoryGrid collections={collections} /></ContentSection>
    </>
  );
}
