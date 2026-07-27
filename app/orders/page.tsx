import type { Metadata } from "next";
import { Package } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Orders", description: "Wholesale customer order history." };

export default function OrdersPage() {
  return (
    <>
      <PageHero eyebrow="Orders" title="Track wholesale order history." description="Shopify customer order queries can populate this workspace for approved buyers." />
      <ContentSection><EmptyState icon={Package} title="No orders yet" description="Completed Shopify checkouts will appear here once connected to an authenticated customer." action={{ label: "Start shopping", href: "/products" }} /></ContentSection>
    </>
  );
}
