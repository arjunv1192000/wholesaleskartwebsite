"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, Heart, PackageCheck, ShieldCheck, Smartphone, Star, Truck, Zap } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { Product } from "@/types/shopify";

const headingWords = ["Mobile", "accessory", "wholesale."];

const categoryPills = [
  { icon: Smartphone, label: "Phone cases" },
  { icon: ShieldCheck, label: "Screen guards" },
  { icon: Zap, label: "Chargers" },
  { icon: Truck, label: "Ready stock" }
];

export function PremiumHomeHero({ products }: { products: Product[] }) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const leadProduct = products[0];
  const clearCase = products[1] ?? products[0];
  const screenGuard = products[3] ?? products[0];
  const charger = products[6] ?? products[0];
  const bundle = products[11] ?? products[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const imageScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 0.94]), { stiffness: 120, damping: 24 });
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -24]);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.92], [1, reducedMotion ? 1 : 0.9]);

  useMouseParallax({ rootRef: heroRef });

  return (
    <section ref={heroRef} className="px-4 pb-10 pt-6">
      <motion.div
        className="mx-auto max-w-[1504px] rounded-[44px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6"
        style={{ opacity: panelOpacity }}
        data-animate-section
      >
        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <motion.div
            className="neo-panel animated-hero-gradient relative min-h-[620px] overflow-hidden rounded-[34px] p-6 md:p-10"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="parallax-layer relative z-20 max-w-[620px]" data-parallax data-parallax-depth="0.34">
              <motion.div
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-muted-foreground soft-icon"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
              >
                <Boxes className="h-4 w-4" />
                Wholesale stock for mobile shops
              </motion.div>

              <h1 className="mt-7 max-w-[11ch] text-balance text-5xl font-black leading-[0.96] tracking-tight md:text-7xl">
                {headingWords.map((word, index) => (
                  <motion.span
                    key={word}
                    className="mr-3 inline-block"
                    initial={reducedMotion ? false : { opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.58, delay: 0.12 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <div className="mt-8 grid max-w-[500px] gap-4 sm:grid-cols-[96px_1fr]">
                <p className="text-6xl font-black text-transparent [-webkit-text-stroke:1px_#9ca3af]">24</p>
                <div className="border-t border-dashed border-muted-foreground/40 pt-4">
                  <h2 className="text-2xl font-semibold">Unit case packs</h2>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    Buy fast-moving cases, tempered glass, chargers, cables, and bundles with shop-friendly wholesale quantities.
                  </p>
                </div>
              </div>

              <Button asChild size="lg" className="premium-cta group mt-8 h-16 rounded-full bg-[#dfff45] px-5 text-base text-foreground hover:bg-[#d2ff22]" data-cursor-hover>
                <Link href="/products">
                  View All Products
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-foreground text-background transition-all duration-300 group-hover:w-14">
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Button>
            </div>

            <div className="parallax-layer pointer-events-none absolute right-[-44px] top-24 h-[360px] w-[360px] rounded-full border border-muted-foreground/20 md:right-8 md:top-16 md:h-[520px] md:w-[520px]" data-parallax data-parallax-depth="-0.28" />
            <div className="parallax-layer absolute right-0 top-[154px] h-[320px] w-[320px] md:right-[72px] md:top-[118px] md:h-[440px] md:w-[440px] xl:right-16" data-parallax data-parallax-depth="0.58">
              <motion.div
                className="relative h-full w-full overflow-hidden rounded-full bg-white/78 p-3 shadow-premium md:p-4"
                animate={reducedMotion ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ scale: imageScale, y: imageY }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-full bg-muted">
                  {leadProduct?.featuredImage ? (
                    <Image
                      src={leadProduct.featuredImage.url}
                      alt={leadProduct.featuredImage.altText ?? leadProduct.title}
                      fill
                      priority
                      sizes="(min-width: 768px) 420px, 300px"
                      className="object-cover [object-position:center_46%]"
                    />
                  ) : null}
                </div>
              </motion.div>
            </div>

            <div className="absolute bottom-8 left-6 z-20 hidden items-center gap-3 text-sm text-muted-foreground md:left-10 lg:flex">
              <span>Fast categories:</span>
              {categoryPills.map((item) => (
                <span key={item.label} className="grid h-9 w-9 place-items-center rounded-full bg-white soft-icon" title={item.label}>
                  <item.icon className="h-4 w-4" />
                </span>
              ))}
            </div>

          </motion.div>

          <aside className="grid gap-5 md:grid-cols-2 xl:grid-cols-1" data-card-group>
            <HeroProductCard product={clearCase} title="Clear case packs" subtitle="Model-ready daily sellers" href={`/products/${clearCase?.handle ?? ""}`} compact />
            <HeroProductCard product={screenGuard} title="Tempered glass guards" subtitle="Retail-ready protection stock" href={`/products/${screenGuard?.handle ?? ""}`} />
          </aside>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.65fr_1.35fr]" data-card-group>
          <div className="neo-panel rounded-[28px] p-6" data-animate-card>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-semibold">More Products</h2>
                <p className="text-muted-foreground">Cases, cables, tools.</p>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-red-500 soft-icon">
                <Heart className="h-5 w-5 fill-current" />
              </span>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-5">
              {products.slice(0, 3).map((product) => (
                <Link key={product.id} href={`/products/${product.handle}`} className="focus-ring relative aspect-square overflow-hidden rounded-[22px] bg-muted" data-cursor-hover>
                  {product.featuredImage ? <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} fill sizes="150px" className="object-cover transition-transform duration-500 hover:scale-105" /> : null}
                </Link>
              ))}
            </div>
          </div>

          <div className="neo-panel flex flex-col items-center justify-center rounded-[28px] p-6 text-center" data-animate-card>
            <div className="flex -space-x-4">
              {["B2B", "COD", "API"].map((name) => (
                <span key={name} className="grid h-14 w-14 place-items-center rounded-full border-4 border-white bg-foreground text-xs font-bold text-background">
                  {name}
                </span>
              ))}
            </div>
            <div className="mt-3 grid h-36 w-36 place-items-center rounded-full bg-blue-500 text-white soft-icon">
              <div>
                <p className="text-4xl font-black" data-counter-to="5" data-counter-suffix="k+">5k+</p>
                <p className="text-sm">Orders</p>
              </div>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold soft-icon">
              <Star className="h-4 w-4 fill-[#dfff45] text-[#dfff45]" />
              <span data-counter-to="4.8" data-counter-decimals="1">4.8</span> buyer rating
            </p>
          </div>

          <Link href={`/products/${bundle?.handle ?? ""}`} className="neo-panel focus-ring group relative min-h-64 overflow-hidden rounded-[28px] p-6" data-animate-card data-cursor-hover>
            <span className="inline-flex rounded-full border bg-white px-4 py-2 text-sm font-semibold">Popular bundle</span>
            <h2 className="relative z-10 mt-6 max-w-xs text-3xl font-semibold leading-tight">Starter inventory for mobile shops</h2>
            <span className="absolute right-5 top-5 z-20 grid h-14 w-14 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 soft-icon">
              <ArrowRight className="h-6 w-6" />
            </span>
            {bundle?.featuredImage ? <Image src={bundle.featuredImage.url} alt={bundle.featuredImage.altText ?? bundle.title} fill sizes="520px" className="object-cover object-center opacity-85 transition-transform duration-700 group-hover:scale-105" /> : null}
            <p className="absolute bottom-5 right-5 z-10 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold soft-icon">
              <PackageCheck className="h-4 w-4 text-foreground" />
              96 units
            </p>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

function HeroProductCard({ product, title, subtitle, href, compact = false }: { product?: Product; title: string; subtitle: string; href: string; compact?: boolean }) {
  return (
    <Link href={href} className={`neo-panel focus-ring group relative overflow-hidden rounded-[28px] p-6 ${compact ? "min-h-56" : "min-h-[430px]"}`} data-animate-card data-cursor-hover>
      <h2 className="relative z-10 max-w-48 text-2xl font-semibold leading-tight">{title}</h2>
      <span className={`${compact ? "bottom-5 left-5" : "right-5 top-5"} absolute z-20 grid h-14 w-14 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 soft-icon`}>
        <ArrowRight className="h-6 w-6" />
      </span>
      {product?.featuredImage ? <Image src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} fill sizes="360px" className="object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-105" /> : null}
      {!compact ? (
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/90 to-transparent p-6 pt-28">
          <h3 className="text-3xl font-semibold leading-none">{title}</h3>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        </div>
      ) : (
        <p className="absolute bottom-5 right-5 z-10 rounded-full bg-white px-4 py-2 text-sm font-bold text-muted-foreground soft-icon">{subtitle}</p>
      )}
    </Link>
  );
}
