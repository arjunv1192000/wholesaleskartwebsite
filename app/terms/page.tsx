import type { Metadata } from "next";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Terms & Conditions", description: "wholesaleskart terms and conditions." };

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title="Terms & Conditions" description="Commercial terms for browsing, ordering, and using wholesaleskart." />
      <ContentSection>
        <div className="neo-panel max-w-none rounded-[28px] border border-white/70 p-8 text-muted-foreground">
          <h2 className="text-foreground">Wholesale purchasing</h2>
          <p>Orders may be subject to account approval, minimum order quantities, stock availability, and Shopify checkout confirmation.</p>
          <h2 className="text-foreground">Pricing and availability</h2>
          <p>Prices, variants, inventory, and checkout terms may change based on Shopify product and cart data.</p>
          <h2 className="text-foreground">Acceptable use</h2>
          <p>Buyers agree to use the storefront for legitimate wholesale purchasing and account management activities.</p>
        </div>
      </ContentSection>
    </>
  );
}
