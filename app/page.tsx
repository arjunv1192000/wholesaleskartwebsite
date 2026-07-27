import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, ChevronLeft, ChevronRight, Crown, Heart, Instagram, Linkedin, Music2, ShieldCheck, Star, Truck, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/ui/motion";
import { CategoryGrid } from "@/features/catalog/components/category-grid";
import { ProductGrid } from "@/features/catalog/components/product-grid";
import { fetchCollections, fetchProducts } from "@/features/catalog/api/catalog";

export const metadata: Metadata = {
  title: "Home",
  description: "A premium wholesale storefront with fast ordering, curated assortments, and Shopify-powered checkout."
};

export default async function HomePage() {
  const [products, collections] = await Promise.all([fetchProducts(), fetchCollections()]);

  return (
    <>
      <section className="px-4 pb-10 pt-6">
        <div className="mx-auto max-w-[1504px] rounded-[44px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
          <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
            <FadeIn className="neo-panel relative min-h-[580px] overflow-hidden rounded-[34px] p-6 md:p-10">
              <div className="relative z-10 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-muted-foreground soft-icon">
                  <Music2 className="h-4 w-4" /> Wholesale is classic
                </div>
                <h1 className="mt-7 text-balance text-5xl font-black tracking-tight md:text-7xl">
                  Sequoia inspiring wholesale.
                </h1>
                <div className="mt-8 grid gap-4 sm:grid-cols-[112px_1fr]">
                  <p className="text-6xl font-black text-transparent [-webkit-text-stroke:1px_#9ca3af]">01</p>
                  <div className="border-t border-dashed border-muted-foreground/40 pt-4">
                    <h2 className="text-2xl font-semibold">Clear margins</h2>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                      Launch your dream wholesale program with curated case packs, buyer controls, and Shopify checkout.
                    </p>
                  </div>
                </div>
                <Button asChild size="lg" className="mt-8 h-16 rounded-full bg-[#dfff45] px-5 text-base text-foreground hover:bg-[#d2ff22]">
                  <Link href="/products">View All Products <span className="grid h-12 w-12 place-items-center rounded-full bg-foreground text-background"><ArrowRight className="h-5 w-5" /></span></Link>
                </Button>
              </div>

              <div className="absolute bottom-16 left-6 z-10 flex items-center gap-3 text-sm text-muted-foreground md:left-10">
                <span>Follow us on:</span>
                {[Twitter, Music2, Instagram, Linkedin].map((Icon, index) => (
                  <span key={index} className="grid h-9 w-9 place-items-center rounded-full bg-white soft-icon"><Icon className="h-4 w-4" /></span>
                ))}
              </div>

              <div className="absolute right-4 top-16 h-[420px] w-[420px] rounded-full border border-muted-foreground/20 md:right-12 md:h-[520px] md:w-[520px]" />
              <Image
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop"
                alt="Blue premium wholesale headphones"
                width={720}
                height={720}
                priority
                className="absolute bottom-14 right-2 h-[330px] w-[330px] rounded-full object-cover shadow-premium md:right-20 md:h-[460px] md:w-[460px]"
              />
              {["left-[60%] top-[24%]", "right-[8%] top-[18%]", "right-[18%] bottom-[22%]", "left-[68%] bottom-[14%]"].map((position, index) => (
                <span key={position} className={`absolute ${position} h-5 w-5 rounded-full bg-foreground/80 shadow-soft ${index % 2 ? "bg-slate-300" : ""}`} />
              ))}
              <div className="absolute bottom-10 right-[18%] z-20 flex h-14 w-14 items-center justify-center rounded-full bg-white soft-icon">
                <ChevronLeft className="h-5 w-5" /><ChevronRight className="h-5 w-5" />
              </div>
            </FadeIn>

            <aside className="grid gap-5">
              <div className="neo-panel rounded-[28px] p-6">
                <h2 className="text-2xl font-semibold">Popular Colors</h2>
                <div className="mt-5 flex gap-5">
                  {["#2f7bdc", "#ff8a1d", "#22c746", "#ef3636", "#2cc8c8"].map((color) => (
                    <span key={color} className="grid h-12 w-12 place-items-center rounded-full bg-white soft-icon">
                      <span className="h-8 w-8 rounded-full" style={{ backgroundColor: color }} />
                    </span>
                  ))}
                </div>
              </div>
              <Link href={`/products/${products[1]?.handle ?? products[0]?.handle ?? ""}`} className="neo-panel focus-ring group relative min-h-56 overflow-hidden rounded-[28px] p-6">
                <h2 className="relative z-10 text-2xl font-semibold leading-tight">New Gen<br />X-Bud</h2>
                <span className="absolute bottom-5 left-5 z-10 grid h-14 w-14 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 soft-icon"><ArrowRight className="h-6 w-6" /></span>
                <Image src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?q=80&w=900&auto=format&fit=crop" alt="Wireless earbuds product card" fill sizes="360px" className="object-cover object-right-bottom opacity-90" />
              </Link>
              <Link href={`/products/${products[2]?.handle ?? products[0]?.handle ?? ""}`} className="neo-panel focus-ring group relative min-h-[430px] overflow-hidden rounded-[28px] p-6">
                <span className="absolute right-5 top-5 z-10 grid h-14 w-14 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 soft-icon"><ArrowRight className="h-6 w-6" /></span>
                <Image src="https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=900&auto=format&fit=crop" alt="Premium headset product card" fill sizes="360px" className="object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/90 to-transparent p-6 pt-28">
                  <h2 className="text-3xl font-semibold leading-none">Light Grey Surface Headphone</h2>
                  <p className="mt-2 text-muted-foreground">Boosted with bass</p>
                </div>
              </Link>
            </aside>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.65fr_1.35fr]">
            <div className="neo-panel rounded-[28px] p-6">
              <div className="flex items-start justify-between">
                <div><h2 className="text-2xl font-semibold">More Products</h2><p className="text-muted-foreground">460 plus items.</p></div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-red-500 soft-icon"><Heart className="h-5 w-5 fill-current" /></span>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-5">
                {products.slice(0, 3).map((product) => (
                  <Link key={product.id} href={`/products/${product.handle}`} className="focus-ring relative aspect-square overflow-hidden rounded-[22px] bg-muted">
                    {product.featuredImage ? <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} fill sizes="150px" className="object-cover" /> : null}
                  </Link>
                ))}
              </div>
            </div>
            <div className="neo-panel flex flex-col items-center justify-center rounded-[28px] p-6 text-center">
              <div className="flex -space-x-4">
                {["A", "R", "B"].map((name) => <span key={name} className="grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-foreground text-background font-bold">{name}</span>)}
              </div>
              <div className="mt-3 grid h-36 w-36 place-items-center rounded-full bg-blue-500 text-white soft-icon">
                <div><p className="text-4xl font-black">5m+</p><p className="text-sm">Orders</p></div>
              </div>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold soft-icon"><Star className="h-4 w-4 fill-[#dfff45] text-[#dfff45]" /> 4.6 reviews</p>
            </div>
            <Link href="/products" className="neo-panel focus-ring group relative min-h-64 overflow-hidden rounded-[28px] p-6">
              <span className="inline-flex rounded-full border bg-white px-4 py-2 text-sm font-semibold">Popular</span>
              <h2 className="relative z-10 mt-6 max-w-xs text-3xl font-semibold leading-tight">Listening Has Been Released</h2>
              <span className="absolute right-5 top-5 z-20 grid h-14 w-14 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 soft-icon"><ArrowRight className="h-6 w-6" /></span>
              <Image src="https://images.unsplash.com/photo-1516724562728-afc824a36e84?q=80&w=1000&auto=format&fit=crop" alt="Premium product lens" fill sizes="520px" className="object-cover object-right opacity-85" />
              <p className="absolute bottom-5 right-5 z-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold soft-icon"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> 4.7</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-[1504px] gap-5 rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:grid-cols-4 md:p-6">
          {[
            { icon: Crown, title: "Private assortments", text: "Buyer-specific merchandising for premium retail programs." },
            { icon: Truck, title: "Fast fulfillment", text: "Wholesale ordering built for repeat purchasing." },
            { icon: ShieldCheck, title: "Buyer controls", text: "Account-aware checkout and customer workflows." },
            { icon: BarChart3, title: "Margin clarity", text: "Clean pricing, pack sizing, and assortment planning." }
          ].map((item) => (
            <Card key={item.title} className="group transition-transform hover:-translate-y-1">
              <CardContent>
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-foreground text-background transition-transform group-hover:rotate-3">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="px-4 py-10">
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

      <section className="px-4 pb-16">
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
