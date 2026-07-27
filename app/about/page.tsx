import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, ChartNoAxesCombined, CheckCircle2, Globe2, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/features/content/components/page-hero";

export const metadata: Metadata = { title: "About", description: "Learn about wholesaleskart and its premium B2B commerce experience." };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A sharper wholesale experience for modern retail teams." description="wholesaleskart blends premium merchandising, elegant procurement, and Shopify-powered reliability for growing wholesale programs." />
      <section className="px-4 pb-16">
        <div className="mx-auto grid max-w-[1504px] gap-6 rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="neo-panel relative min-h-[520px] overflow-hidden rounded-[32px] border border-white/70 p-8 md:p-10">
              <Image src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1400&auto=format&fit=crop" alt="Modern wholesale operations workspace" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-tr from-foreground/68 via-foreground/18 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end text-white">
                <p className="inline-flex w-fit rounded-full bg-white/18 px-4 py-2 text-sm font-black uppercase backdrop-blur">Commerce studio</p>
                <h2 className="mt-5 max-w-xl text-4xl font-black tracking-tight md:text-6xl">Wholesale should feel as refined as retail.</h2>
                <p className="mt-5 max-w-lg text-base leading-7 text-white/78">We design B2B buying flows for teams that care about speed, trust, and presentation in equal measure.</p>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                { icon: Sparkles, title: "Premium by default", text: "Retail buyers should not have to trade elegance for operational depth." },
                { icon: Globe2, title: "API-first commerce", text: "Products, carts, customers, and checkout are modeled around Shopify Storefront GraphQL." },
                { icon: ShieldCheck, title: "Designed to scale", text: "Feature-based architecture keeps catalog, cart, customer, and content flows easy to extend." }
              ].map((item) => (
                <Card key={item.title} className="group transition-transform hover:-translate-y-1">
                  <CardContent>
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white soft-icon"><item.icon className="h-6 w-6" /></span>
                    <h2 className="mt-5 text-xl font-black">{item.title}</h2>
                    <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["2.4k+", "SKU programs"],
              ["96%", "Pack accuracy"],
              ["4-7", "Day fulfillment"],
              ["42%", "Avg margin lift"]
            ].map(([value, label]) => (
              <div key={label} className="neo-panel rounded-[28px] border border-white/70 p-6">
                <p className="text-4xl font-black">{value}</p>
                <p className="mt-2 text-sm font-black uppercase text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="neo-panel rounded-[32px] border border-white/70 p-8">
              <p className="text-sm font-black uppercase text-muted-foreground">Operating model</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight">From product signal to repeat order.</h2>
              <p className="mt-4 leading-7 text-muted-foreground">wholesaleskart is built around the moments that make B2B commerce work: assortment discovery, buyer confidence, fast cart building, checkout handoff, and reorder memory.</p>
              <Button asChild className="mt-6 rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]"><Link href="/products">Explore catalog <ArrowRight className="h-4 w-4" /></Link></Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Boxes, title: "Curate", text: "Organize products into buyer-ready categories and program capsules." },
                { icon: ChartNoAxesCombined, title: "Price", text: "Expose clean packs, margin signals, and high-confidence wholesale terms." },
                { icon: Truck, title: "Fulfill", text: "Support repeat orders, checkout handoff, and operational clarity." },
                { icon: CheckCircle2, title: "Retain", text: "Use saved products, carts, and customer flows to keep buyers moving." }
              ].map((item) => (
                <div key={item.title} className="neo-panel rounded-[28px] border border-white/70 p-6">
                  <item.icon className="h-6 w-6" />
                  <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
