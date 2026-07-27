import type { Metadata } from "next";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "FAQ", description: "wholesaleskart frequently asked questions." };

const faqs = [
  ["How are products loaded?", "Products, variants, collections, carts, customers, and checkout handoff are designed around Shopify Storefront GraphQL API operations."],
  ["Can this support B2B buyers?", "Yes. The UI is structured around account-based customer workflows, repeat purchasing, saved products, and case-pack ordering."],
  ["What happens without Shopify credentials?", "Local development uses demo data so the interface remains testable while production credentials are configured."],
  ["Is the design accessible?", "Forms use labels, interactive controls include focus states, contrast targets WCAG AA, and layouts adapt across mobile, tablet, and desktop."]
];

export default function FAQPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Answers for wholesale teams." description="Operational details for buyers, admins, and storefront teams." />
      <ContentSection>
        <Accordion type="single" collapsible className="neo-panel rounded-[28px] border border-white/70 px-6">
          {faqs.map(([question, answer], index) => (
            <AccordionItem key={question} value={`item-${index}`}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ContentSection>
    </>
  );
}
