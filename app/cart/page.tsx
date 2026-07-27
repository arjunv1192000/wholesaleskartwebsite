import type { Metadata } from "next";
import { CartClient } from "@/features/cart/components/cart-client";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Cart", description: "Review wholesale case packs before Shopify checkout." };

export default function CartPage() {
  return (
    <>
      <PageHero eyebrow="Cart" title="Review your wholesale order." description="Cart operations are designed for Shopify Storefront cart mutations and checkout URL handoff." />
      <ContentSection><CartClient /></ContentSection>
    </>
  );
}
