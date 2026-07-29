"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { HoverLift } from "@/components/ui/motion";
import { addCartItem, isWishlisted, productToWishlistItem, subscribeCommerce, toggleWishlistItem } from "@/features/cart/lib/local-commerce";
import { formatMoney } from "@/lib/utils";
import type { Product } from "@/types/shopify";

export function ProductCard({ product }: { product: Product }) {
  const price = product.priceRange.minVariantPrice;
  const variant = product.variants.nodes.find((item) => item.availableForSale) ?? product.variants.nodes[0];
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSaved(isWishlisted(product.id));
    return subscribeCommerce(() => setSaved(isWishlisted(product.id)));
  }, [product.id]);

  return (
    <HoverLift className="group h-full" data-animate-card>
      <article className="neo-panel group/card flex h-full flex-col overflow-hidden rounded-[28px] border border-white/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium">
        <Link href={`/products/${product.handle}`} className="focus-ring relative aspect-[4/3] overflow-hidden rounded-[24px] bg-muted" data-cursor-hover>
          {product.featuredImage ? (
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />
          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/88 px-3 py-2 text-xs font-black text-foreground soft-icon backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            {product.productType || "Wholesale"}
          </div>
        </Link>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase text-accent">{product.vendor}</p>
              <h2 className="mt-2 text-lg font-bold leading-tight">
                <Link href={`/products/${product.handle}`} className="focus-ring rounded-md hover:underline" data-cursor-hover>
                  {product.title}
                </Link>
              </h2>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white text-red-500 hover:bg-white soft-icon"
              onClick={() => setSaved(toggleWishlistItem(productToWishlistItem(product)))}
              aria-label={saved ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
              data-cursor-hover
            >
              <Heart className={`h-5 w-5 ${saved ? "fill-current" : ""}`} />
            </Button>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">{product.description}</p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <p className="font-black">{formatMoney(price.amount, price.currencyCode)}</p>
            <Button
              size="sm"
              variant="accent"
              className="rounded-full"
              disabled={!variant?.availableForSale}
              onClick={() => {
                if (!variant) return;
                addCartItem({ productId: product.id, variantId: variant.id, handle: product.handle, title: product.title, variantTitle: variant.title, quantity: 1, price: variant.price, image: product.featuredImage });
                setAdded(true);
                window.setTimeout(() => setAdded(false), 1400);
              }}
              data-cursor-hover
            >
              <ShoppingBag className="h-4 w-4" /> {added ? "Added" : "Add"}
            </Button>
          </div>
        </div>
      </article>
    </HoverLift>
  );
}
