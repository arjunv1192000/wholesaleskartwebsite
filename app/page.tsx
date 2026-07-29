import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Crown, PackageCheck, ShieldCheck, Smartphone, Star, Tags, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryGrid } from "@/features/catalog/components/category-grid";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { fetchCollections, fetchProducts } from "@/features/catalog/api/catalog";
import { PremiumHomeHero } from "@/features/home/components/premium-home-hero";

export const metadata: Metadata = {
  title: "Home",
  description: "A premium wholesale storefront with fast ordering, curated assortments, and Shopify-powered checkout."
};

export default async function HomePage() {
  const [products, collections] = await Promise.all([fetchProducts(), fetchCollections()]);

  return (
    <>
      <PremiumHomeHero products={products} />

      <section className="px-4 py-10" data-animate-section>
        <div className="mx-auto max-w-[1504px] rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.4fr]" data-card-group>
            <div className="neo-panel relative overflow-hidden rounded-[28px] border border-white/70 p-6 md:p-8" data-animate-card>
              <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full border border-foreground/10" />
              <div className="absolute -bottom-20 right-8 h-52 w-52 rounded-full bg-[#dfff45]/30 blur-3xl" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-muted-foreground soft-icon">
                <PackageCheck className="h-4 w-4 text-foreground" />
                Wholesale engine
              </span>
              <h2 className="relative mt-6 max-w-md text-4xl font-black leading-tight tracking-tight md:text-5xl">
                Built for repeat mobile-accessory buying.
              </h2>
              <p className="relative mt-4 max-w-md text-sm leading-6 text-muted-foreground">
                Order cases, guards, chargers, cables, and bundles with clearer packs, stock signals, and buyer-friendly checkout.
              </p>
              <div className="relative mt-7 grid grid-cols-3 gap-3">
                {[
                  ["24", "unit packs"],
                  ["48", "case packs"],
                  ["96", "pallet scale"]
                ].map(([value, label]) => (
                  <div key={label} className="rounded-[20px] bg-white/86 p-4 text-center soft-icon">
                    <p className="text-2xl font-black">{value}</p>
                    <p className="mt-1 text-[11px] font-bold uppercase text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2" data-card-group>
              {[
                { icon: Smartphone, label: "Case packs", title: "Model-ready assortments", text: "Fast-moving Samsung, Redmi, Realme, Oppo, and Vivo accessory stock.", metric: "12 lines" },
                { icon: Truck, label: "Fulfillment", title: "Ready-to-ship inventory", text: "Repeat ordering flows for shops that need predictable replenishment.", metric: "240 units" },
                { icon: ShieldCheck, label: "Controls", title: "Buyer-safe checkout", text: "Account-aware cart, wishlist, and wholesale purchasing workflows.", metric: "B2B ready" },
                { icon: Tags, label: "Margins", title: "Clear price ladders", text: "Pack sizing and price ranges buyers can scan before they commit.", metric: "$2-$120" }
              ].map((item) => (
                <Link
                  key={item.title}
                  href="/products"
                  className="neo-panel focus-ring group relative min-h-56 overflow-hidden rounded-[28px] border border-white/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium"
                  data-animate-card
                  data-cursor-hover
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#dfff45] via-cyan-300 to-transparent opacity-80" />
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-[16px] bg-foreground text-background transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-white px-3 py-2 text-xs font-black uppercase text-muted-foreground soft-icon">{item.metric}</span>
                  </div>
                  <p className="mt-5 text-xs font-black uppercase text-accent">{item.label}</p>
                  <h3 className="mt-2 text-2xl font-black leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black transition-transform duration-300 group-hover:translate-x-1">
                    Browse products <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10" data-animate-section>
        <div className="mx-auto max-w-[1504px] rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-accent">Categories</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Merchandising rooms</h2>
          </div>
          <Button asChild variant="outline"><Link href="/categories">All categories</Link></Button>
        </div>
        <CategoryGrid collections={collections.slice(0, 4)} />
        </div>
      </section>

      <section className="px-4 py-10" data-animate-section>
        <div className="mx-auto max-w-[1504px] overflow-hidden rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6" data-horizontal-showcase>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase text-accent">Showcase</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Built for buyer flow</h2>
            </div>
          </div>
          <div className="flex w-max max-w-none gap-4 will-change-transform" data-horizontal-track>
            {products.slice(0, 8).map((product) => (
              <Link key={product.id} href={`/products/${product.handle}`} className="neo-panel focus-ring group relative h-80 w-[280px] shrink-0 overflow-hidden rounded-[28px] border border-white/70 p-5" data-animate-card data-cursor-hover>
                {product.featuredImage ? <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} fill sizes="280px" className="object-cover transition-transform duration-700 group-hover:scale-110" /> : null}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/90 to-transparent p-5 pt-24">
                  <p className="text-xs font-bold uppercase text-accent">{product.vendor}</p>
                  <h3 className="mt-2 text-xl font-black leading-tight">{product.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10" data-animate-section>
        <div className="mx-auto overflow-hidden rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6" data-card-group>
          <div className="testimonial-marquee flex w-max gap-4">
            {[...[
              "Case packs finally feel effortless.",
              "The buyer flow is clean and fast.",
              "Our reorder calls dropped immediately.",
              "Premium merchandising without the mess.",
              "Margins are much easier to explain."
            ], ...[
              "Case packs finally feel effortless.",
              "The buyer flow is clean and fast.",
              "Our reorder calls dropped immediately.",
              "Premium merchandising without the mess.",
              "Margins are much easier to explain."
            ]].map((quote, index) => (
              <div key={`${quote}-${index}`} className="neo-panel w-[320px] rounded-[28px] border border-white/70 p-6" data-animate-card>
                <div className="flex gap-1 text-yellow-400">{Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-4 w-4 fill-current" />)}</div>
                <p className="mt-4 text-lg font-bold leading-snug">{quote}</p>
                <p className="mt-4 text-sm text-muted-foreground">Verified wholesale buyer</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16" data-animate-section>
        <div className="mx-auto max-w-[1504px] rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-accent">Best sellers</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Objects buyers remember</h2>
          </div>
          <Button asChild variant="outline"><Link href="/products">View all</Link></Button>
        </div>
        <ProductGrid products={products.slice(0, 6)} />
        </div>
      </section>
    </>
  );
}
