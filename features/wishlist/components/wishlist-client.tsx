"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { addCartItem, readWishlist, removeWishlistItem, subscribeCommerce, type LocalWishlistItem } from "@/features/cart/lib/local-commerce";
import { formatMoney } from "@/lib/utils";

export function WishlistClient() {
  const [items, setItems] = useState<LocalWishlistItem[]>([]);

  useEffect(() => {
    setItems(readWishlist());
    return subscribeCommerce(() => setItems(readWishlist()));
  }, []);

  if (!items.length) {
    return <EmptyState icon={Heart} title="No saved products yet" description="Save products from product cards or product details to build your next wholesale order." action={{ label: "Browse products", href: "/products" }} />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <article key={item.productId} className="neo-panel overflow-hidden rounded-[28px] border border-white/70 p-4">
          <Link href={`/products/${item.handle}`} className="focus-ring relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-muted">
            {item.image ? <Image src={item.image.url} alt={item.image.altText ?? item.title} fill sizes="(min-width: 1280px) 33vw, 100vw" className="object-cover" /> : null}
          </Link>
          <div className="p-2 pt-5">
            <p className="text-xs font-black uppercase text-muted-foreground">{item.productType}</p>
            <h2 className="mt-2 text-xl font-black"><Link href={`/products/${item.handle}`}>{item.title}</Link></h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground line-clamp-2">{item.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <p className="font-black">{formatMoney(item.price.amount, item.price.currencyCode)}</p>
              <div className="flex gap-2">
                <Button size="icon" variant="accent" className="rounded-full" onClick={() => addCartItem({ productId: item.productId, variantId: `${item.productId}-wishlist`, handle: item.handle, title: item.title, variantTitle: "Saved case pack", quantity: 1, price: item.price, image: item.image })} aria-label={`Add ${item.title} to cart`}><ShoppingBag className="h-5 w-5" /></Button>
                <Button size="icon" variant="ghost" className="rounded-full bg-white text-destructive soft-icon" onClick={() => setItems(removeWishlistItem(item.productId))} aria-label={`Remove ${item.title}`}><Trash2 className="h-5 w-5" /></Button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
