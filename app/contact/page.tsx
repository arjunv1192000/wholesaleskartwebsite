import type { Metadata } from "next";
import { Clock3, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ContactForm } from "@/features/content/components/contact-form";
import { PageHero } from "@/features/content/components/page-hero";

export const metadata: Metadata = { title: "Contact", description: "Contact wholesaleskart for wholesale pricing, support, and buyer access." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to a wholesale specialist." description="Request pricing, account approval, catalog support, or help connecting Shopify operations." />
      <section className="px-4 pb-16">
        <div className="mx-auto grid max-w-[1504px] gap-6 rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid gap-5">
            <div className="neo-panel rounded-[32px] border border-white/70 p-8">
              <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">Wholesale desk</p>
              <h2 className="mt-5 text-4xl font-black tracking-tight">Fast answers for serious buying teams.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">Send your program details and we will help with pricing, account access, Shopify checkout setup, or order support.</p>
              <div className="mt-8 grid gap-4">
                {[
                  { icon: Mail, label: "Email", value: "hello@wholesaleskart.com" },
                  { icon: Phone, label: "Phone", value: "+1 555 014 7720" },
                  { icon: MapPin, label: "Studio", value: "New York, NY" },
                  { icon: Clock3, label: "Response", value: "Within 1 business day" }
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 rounded-[24px] bg-white/76 p-4 soft-icon">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-[#dfff45]"><item.icon className="h-5 w-5" /></span>
                    <div>
                      <p className="text-xs font-black uppercase text-muted-foreground">{item.label}</p>
                      <p className="font-black">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="neo-panel rounded-[28px] border border-white/70 p-6">
                <MessageCircle className="h-6 w-6" />
                <h3 className="mt-4 text-lg font-black">Buyer support</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Help with saved assortments, orders, and checkout handoff.</p>
              </div>
              <div className="neo-panel rounded-[28px] border border-white/70 p-6">
                <ShieldCheck className="h-6 w-6" />
                <h3 className="mt-4 text-lg font-black">Account approval</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Set up buyer access, terms, and volume purchasing flows.</p>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <p className="inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">Inquiry</p>
              <h2 className="text-3xl font-black tracking-tight">Start a wholesale conversation.</h2>
            </CardHeader>
            <CardContent><ContactForm /></CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
