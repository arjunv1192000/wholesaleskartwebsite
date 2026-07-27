import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Checkout", description: "Secure Shopify checkout for wholesale orders." };

export default function CheckoutPage() {
  return (
    <>
      <PageHero eyebrow="Checkout" title="Secure checkout through Shopify." description="When a cart exists, buyers are handed off to the Shopify checkout URL created by the Storefront API." />
      <ContentSection><EmptyState icon={LockKeyhole} title="No active checkout" description="Create a cart first, then continue to a secure Shopify checkout session." action={{ label: "Go to cart", href: "/cart" }} /></ContentSection>
    </>
  );
}
