import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Package, Settings, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/features/content/components/page-hero";
import { ContentSection } from "@/features/content/components/content-section";

export const metadata: Metadata = { title: "Customer Dashboard", description: "Wholesale customer dashboard for orders, profile, cart, and saved products." };

const items = [
  { href: "/orders", title: "Orders", text: "Review fulfillment status and order history.", icon: Package },
  { href: "/profile", title: "Profile", text: "Manage buyer details and company information.", icon: Settings },
  { href: "/wishlist", title: "Wishlist", text: "Return to saved assortment ideas.", icon: Heart },
  { href: "/cart", title: "Cart", text: "Continue a wholesale checkout.", icon: ShoppingBag }
];

export default function CustomerPage() {
  return (
    <>
      <PageHero eyebrow="Dashboard" title="Wholesale operations in one quiet place." description="A polished buyer workspace for repeat orders, saved products, profile data, and Shopify checkout actions." />
      <ContentSection>
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-[28px]">
              <Card className="group h-full transition-transform hover:-translate-y-1">
                <CardContent>
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white soft-icon">
                    <item.icon className="h-6 w-6 text-foreground" />
                  </span>
                  <h2 className="mt-5 text-xl font-black">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#dfff45] px-4 py-2 text-sm font-bold transition-transform group-hover:translate-x-1">Open <ArrowRight className="h-4 w-4" /></span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </ContentSection>
    </>
  );
}
