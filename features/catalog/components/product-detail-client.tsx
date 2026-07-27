"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown, Heart, Minus, PackageCheck, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { addCartItem, isWishlisted, productToWishlistItem, subscribeCommerce, toggleWishlistItem } from "@/features/cart/lib/local-commerce";
import { ProductCard } from "@/features/catalog/components/product-card";
import { createCart } from "@/lib/shopify";
import { formatMoney } from "@/lib/utils";
import type { Product, ProductVariant, ShopifyImage } from "@/types/shopify";

type ProductDetailClientProps = {
  product: Product;
  relatedProducts: Product[];
};

type AddState = "idle" | "adding" | "added" | "error";

const getVariantLabel = (variant: ProductVariant) =>
  variant.selectedOptions.map((option) => option.value).join(" / ") || variant.title;

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const firstAvailable = product.variants.nodes.find((variant) => variant.availableForSale) ?? product.variants.nodes[0];
  const [selectedVariantId, setSelectedVariantId] = useState(firstAvailable?.id ?? "");
  const selectedVariant = product.variants.nodes.find((variant) => variant.id === selectedVariantId) ?? firstAvailable;
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState<ShopifyImage | null>(product.featuredImage);
  const [wishlisted, setWishlisted] = useState(false);
  const [addState, setAddState] = useState<AddState>("idle");
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);

  const gallery = useMemo(() => {
    const images = [product.featuredImage, ...relatedProducts.map((item) => item.featuredImage)].filter(Boolean) as ShopifyImage[];
    return Array.from(new Map(images.map((image) => [image.url, image])).values()).slice(0, 5);
  }, [product.featuredImage, relatedProducts]);

  const unitPrice = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const maxQuantity = selectedVariant?.quantityAvailable ?? 999;
  const inStock = Boolean(selectedVariant?.availableForSale);
  const subtotal = Number(unitPrice.amount) * quantity;

  useEffect(() => {
    setWishlisted(isWishlisted(product.id));
    return subscribeCommerce(() => setWishlisted(isWishlisted(product.id)));
  }, [product.id]);

  const addToCart = async () => {
    if (!selectedVariant || !inStock) return;
    setAddState("adding");
    try {
      addCartItem({ productId: product.id, variantId: selectedVariant.id, handle: product.handle, title: product.title, variantTitle: selectedVariant.title, quantity, price: unitPrice, image: product.featuredImage });

      try {
        const cart = await createCart([{ merchandiseId: selectedVariant.id, quantity }]);
        setCheckoutUrl(cart.checkoutUrl);
      } catch {
        setCheckoutUrl(null);
      }

      setAddState("added");
      window.setTimeout(() => setAddState("idle"), 2400);
    } catch {
      setAddState("error");
    }
  };

  return (
    <>
      <section className="px-4 py-8">
        <div className="mx-auto grid max-w-[1504px] items-start gap-6 rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6 lg:grid-cols-[minmax(0,0.98fr)_minmax(460px,0.82fr)]">
          <div className="grid gap-4 lg:sticky lg:top-24">
            <motion.div layout className="neo-panel relative aspect-[4/3] overflow-hidden rounded-[32px] border border-white/70">
              {selectedImage ? <Image src={selectedImage.url} alt={selectedImage.altText ?? product.title} fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" /> : null}
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/86 px-4 py-2 text-sm font-black soft-icon backdrop-blur">
                <Star className="h-4 w-4 fill-[#dfff45] text-[#dfff45]" /> 4.8 buyer rating
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-[24px] border border-white/80 bg-white/92 p-3 shadow-premium backdrop-blur-xl md:inset-x-5 md:bottom-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-black uppercase tracking-wide text-muted-foreground">Wholesale terms</p>
                  <span className="rounded-full bg-[#dfff45] px-3 py-1 text-xs font-black text-foreground">Live</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["MOQ", "24 units"],
                    ["Terms", "Net 30"],
                    ["Ship", "4-7 days"]
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-[18px] bg-white px-3 py-2 text-center soft-icon">
                      <p className="text-[10px] font-black uppercase text-muted-foreground">{label}</p>
                      <p className="mt-1 text-sm font-black text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <div className="grid grid-cols-5 gap-3">
              {gallery.map((image) => (
                <button
                  key={image.url}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`focus-ring relative aspect-square overflow-hidden rounded-[22px] border bg-white soft-icon ${selectedImage?.url === image.url ? "border-foreground" : "border-white/70"}`}
                  aria-label={`View ${image.altText ?? product.title}`}
                >
                  <Image src={image.url} alt={image.altText ?? product.title} fill sizes="120px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="neo-panel rounded-[32px] border border-white/70 p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">{product.vendor}</p>
                <h1 className="mt-5 text-balance text-4xl font-black tracking-tight md:text-6xl">{product.title}</h1>
              </div>
              <Button type="button" variant="ghost" size="icon" className="h-14 w-14 shrink-0 rounded-full bg-white text-red-500 soft-icon" onClick={() => setWishlisted(toggleWishlistItem(productToWishlistItem(product)))} aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}>
                <Heart className={`h-6 w-6 ${wishlisted ? "fill-current" : ""}`} />
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-4">
              <p className="text-4xl font-black">{formatMoney(unitPrice.amount, unitPrice.currencyCode)}</p>
              <p className="mb-1 text-sm font-bold text-muted-foreground">Subtotal {formatMoney(subtotal, unitPrice.currencyCode)}</p>
            </div>
            <p className="mt-5 text-base leading-7 text-muted-foreground">{product.description}</p>

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-black uppercase text-muted-foreground">Choose pack</h2>
                <span className={`rounded-full px-3 py-1 text-xs font-black ${inStock ? "bg-[#dfff45] text-foreground" : "bg-white text-muted-foreground soft-icon"}`}>
                  {inStock ? "In stock" : "Unavailable"}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {product.variants.nodes.map((variant) => {
                  const selected = selectedVariant?.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(1);
                      }}
                      disabled={!variant.availableForSale}
                      className={`focus-ring rounded-[24px] border p-4 text-left transition-all disabled:cursor-not-allowed disabled:opacity-50 ${selected ? "border-foreground bg-foreground text-background" : "border-white/70 bg-white/76 soft-icon hover:bg-white"}`}
                    >
                      <span className="block text-sm font-black">{getVariantLabel(variant)}</span>
                      <span className="mt-1 block text-sm font-semibold opacity-75">{formatMoney(variant.price.amount, variant.price.currencyCode)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-[180px_1fr]">
              <div>
                <label className="mb-3 block text-sm font-black uppercase text-muted-foreground" htmlFor="quantity">Quantity</label>
                <div className="flex h-14 items-center justify-between rounded-full bg-white px-2 soft-icon">
                  <Button type="button" variant="ghost" size="icon" className="rounded-full" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus className="h-5 w-5" /></Button>
                  <input id="quantity" value={quantity} onChange={(event) => setQuantity(Math.min(maxQuantity, Math.max(1, Number(event.target.value) || 1)))} className="w-12 bg-transparent text-center text-lg font-black focus:outline-none" inputMode="numeric" />
                  <Button type="button" variant="ghost" size="icon" className="rounded-full" onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))} aria-label="Increase quantity"><Plus className="h-5 w-5" /></Button>
                </div>
              </div>
              <div className="self-end">
                <Button type="button" size="lg" className="h-14 w-full rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]" onClick={addToCart} disabled={!inStock || addState === "adding"}>
                  <ShoppingBag className="h-5 w-5" /> {addState === "adding" ? "Adding..." : addState === "added" ? "Added to cart" : "Add case pack"}
                </Button>
              </div>
            </div>

            {addState === "added" ? (
              <div role="status" className="mt-5 rounded-[24px] bg-white/82 p-4 text-sm font-semibold soft-icon">
                Added {quantity} x {selectedVariant?.title} to your cart. {checkoutUrl ? <Link className="underline" href={checkoutUrl}>Continue to Shopify checkout</Link> : <Link className="underline" href="/cart">View cart</Link>}
              </div>
            ) : null}
            {addState === "error" ? <div role="alert" className="mt-5 rounded-[24px] bg-white/82 p-4 text-sm font-semibold text-destructive soft-icon">Could not add this item. Please try again.</div> : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Truck, label: "Fast fulfillment" },
                { icon: ShieldCheck, label: "Secure checkout" },
                { icon: RotateCcw, label: "Easy reorders" }
              ].map((item) => (
                <div key={item.label} className="rounded-[22px] bg-white/76 p-4 soft-icon">
                  <item.icon className="h-5 w-5" />
                  <p className="mt-2 text-sm font-black">{item.label}</p>
                </div>
              ))}
            </div>

            <Accordion type="single" collapsible defaultValue="details" className="mt-8 rounded-[24px] bg-white/70 px-5 soft-icon">
              <AccordionItem value="details"><AccordionTrigger>Product details</AccordionTrigger><AccordionContent>{product.description} Materials and packaging are selected for premium retail presentation and repeated wholesale purchasing.</AccordionContent></AccordionItem>
              <AccordionItem value="shipping"><AccordionTrigger>Shipping and fulfillment</AccordionTrigger><AccordionContent>Most wholesale case packs ship in 4-7 business days. Shopify checkout calculates final shipping and tax where configured.</AccordionContent></AccordionItem>
              <AccordionItem value="returns"><AccordionTrigger>Returns and support</AccordionTrigger><AccordionContent>Approved wholesale buyers can contact support for replacements, reorder help, and account-specific terms.</AccordionContent></AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {relatedProducts.length ? (
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-[1504px] rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">Related</p>
                <h2 className="mt-4 text-3xl font-black tracking-tight">Complete the assortment</h2>
              </div>
              <Button asChild variant="outline" className="rounded-full"><Link href="/products">View all <ChevronDown className="h-4 w-4 -rotate-90" /></Link></Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.slice(0, 3).map((item) => <ProductCard key={item.id} product={item} />)}
            </div>
          </div>
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/70 bg-background/90 p-3 backdrop-blur-xl lg:hidden">
        <Button type="button" size="lg" className="h-14 w-full rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]" onClick={addToCart} disabled={!inStock || addState === "adding"}>
          <PackageCheck className="h-5 w-5" /> {formatMoney(subtotal, unitPrice.currencyCode)} - Add to cart
        </Button>
      </div>
    </>
  );
}
