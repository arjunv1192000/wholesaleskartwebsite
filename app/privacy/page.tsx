import type { Metadata } from "next";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Privacy Policy", description: "wholesaleskart privacy policy." };

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" description="How wholesaleskart handles buyer, account, and order information." />
      <ContentSection>
        <div className="neo-panel max-w-none rounded-[28px] border border-white/70 p-8 text-muted-foreground">
          <h2 className="text-foreground">Information we collect</h2>
          <p>We collect account, company, contact, cart, order, and support information needed to operate a wholesale commerce experience.</p>
          <h2 className="text-foreground">How we use it</h2>
          <p>Information is used for authentication, checkout, fulfillment, buyer support, fraud prevention, and service improvement.</p>
          <h2 className="text-foreground">Service providers</h2>
          <p>Shopify and connected commerce services may process information required for Storefront API operations and checkout.</p>
        </div>
      </ContentSection>
    </>
  );
}
