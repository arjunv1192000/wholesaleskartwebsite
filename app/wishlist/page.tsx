import type { Metadata } from "next";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";
import { WishlistClient } from "@/features/wishlist/components/wishlist-client";

export const metadata: Metadata = { title: "Wishlist", description: "Saved wholesale products and future replenishment ideas." };

export default function WishlistPage() {
  return (
    <>
      <PageHero eyebrow="Wishlist" title="Your saved assortment ideas." description="Keep track of launch candidates, replenishment picks, and buyer-approved products." />
      <ContentSection><WishlistClient /></ContentSection>
    </>
  );
}
