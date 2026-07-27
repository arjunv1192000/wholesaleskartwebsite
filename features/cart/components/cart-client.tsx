"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, CreditCard, LockKeyhole, Minus, PackageCheck, Plus, ShoppingCart, TicketPercent, Trash2, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { clearCart, readCart, removeCartItem, subscribeCommerce, updateCartItemQuantity, type LocalCartItem } from "@/features/cart/lib/local-commerce";
import { formatMoney } from "@/lib/utils";

export function CartClient() {
  const [items, setItems] = useState<LocalCartItem[]>([]);

  useEffect(() => {
    setItems(readCart());
    return subscribeCommerce(() => setItems(readCart()));
  }, []);

  const subtotal = useMemo(() => items.reduce((total, item) => total + Number(item.price.amount) * item.quantity, 0), [items]);
  const currency = items[0]?.price.currencyCode ?? "USD";
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const estimatedSavings = subtotal * 0.12;
  const reorderProgress = Math.min(100, Math.round((subtotal / 250) * 100));

  if (!items.length) {
    return <EmptyState icon={ShoppingCart} title="Your cart is empty" description="Add demo case packs from the product catalog to start checkout." action={{ label: "Shop products", href: "/products" }} />;
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_420px]">
      <div className="grid gap-5">
        <div className="neo-panel rounded-[32px] border border-white/70 p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">Cart deck</p>
              <h2 className="mt-4 text-3xl font-black tracking-tight">Wholesale case packs</h2>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">{itemCount} units staged for checkout</p>
            </div>
            <Button asChild variant="outline" className="h-12 rounded-full"><Link href="/products">Add more products</Link></Button>
          </div>

          <div className="mt-6 grid gap-4">
            {items.map((item, index) => {
              const lineTotal = Number(item.price.amount) * item.quantity;
              return (
                <article key={item.variantId} className="grid gap-4 rounded-[28px] border border-white/70 bg-white/72 p-4 soft-icon lg:grid-cols-[140px_1fr_180px] lg:items-center">
                  <Link href={`/products/${item.handle}`} className="focus-ring relative aspect-square overflow-hidden rounded-[24px] bg-muted">
                    {item.image ? <Image src={item.image.url} alt={item.image.altText ?? item.title} fill sizes="140px" className="object-cover" /> : null}
                    <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white text-xs font-black soft-icon">{index + 1}</span>
                  </Link>

                  <div className="min-w-0">
                    <p className="text-xs font-black uppercase text-muted-foreground">{item.variantTitle}</p>
                    <h2 className="mt-1 text-2xl font-black leading-tight"><Link href={`/products/${item.handle}`}>{item.title}</Link></h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-[20px] bg-white/76 p-3">
                        <p className="text-xs font-black uppercase text-muted-foreground">Unit price</p>
                        <p className="mt-1 font-black">{formatMoney(item.price.amount, item.price.currencyCode)}</p>
                      </div>
                      <div className="rounded-[20px] bg-white/76 p-3">
                        <p className="text-xs font-black uppercase text-muted-foreground">Line total</p>
                        <p className="mt-1 font-black">{formatMoney(lineTotal, item.price.currencyCode)}</p>
                      </div>
                      <div className="rounded-[20px] bg-[#dfff45]/80 p-3">
                        <p className="text-xs font-black uppercase text-foreground/70">Status</p>
                        <p className="mt-1 font-black">Reserved</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:flex-col lg:items-end">
                    <div className="flex h-12 items-center gap-2 rounded-full bg-white px-2 soft-icon">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={() => setItems(updateCartItemQuantity(item.variantId, item.quantity - 1))} aria-label="Decrease quantity"><Minus className="h-4 w-4" /></Button>
                      <span className="w-8 text-center font-black">{item.quantity}</span>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full" onClick={() => setItems(updateCartItemQuantity(item.variantId, item.quantity + 1))} aria-label="Increase quantity"><Plus className="h-4 w-4" /></Button>
                    </div>
                    <Button variant="ghost" className="rounded-full bg-white px-4 text-destructive soft-icon" onClick={() => setItems(removeCartItem(item.variantId))} aria-label={`Remove ${item.title}`}>
                      <Trash2 className="h-5 w-5" /> Remove
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Truck, title: "4-7 day ship", text: "Fulfillment timing depends on final checkout region." },
            { icon: PackageCheck, title: "Case-pack ready", text: "Quantities and variants are staged for wholesale." },
            { icon: BadgeCheck, title: "Buyer terms", text: "Net terms and shipping can be applied in Shopify." }
          ].map((item) => (
            <div key={item.title} className="neo-panel rounded-[28px] border border-white/70 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white soft-icon"><item.icon className="h-5 w-5" /></span>
              <h3 className="mt-4 font-black">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <aside className="neo-panel self-start rounded-[32px] border border-white/70 p-6 xl:sticky xl:top-24">
        <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-black uppercase text-muted-foreground soft-icon">Summary</p>
        <h2 className="mt-4 text-3xl font-black">Order summary</h2>

        <div className="mt-6 rounded-[28px] bg-foreground p-5 text-background">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-background/70">Estimated total</p>
            <LockKeyhole className="h-5 w-5" />
          </div>
          <p className="mt-3 text-4xl font-black">{formatMoney(subtotal, currency)}</p>
          <p className="mt-2 text-sm font-semibold text-background/70">Shipping and taxes calculated at checkout.</p>
        </div>

        <div className="mt-6 grid gap-4 text-sm font-bold">
          <div className="flex justify-between"><span className="text-muted-foreground">Items</span><span>{itemCount}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatMoney(subtotal, currency)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Wholesale savings</span><span>{formatMoney(estimatedSavings, currency)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Estimated shipping</span><span>Checkout</span></div>
        </div>

        <div className="mt-6 rounded-[24px] bg-white/76 p-4 soft-icon">
          <div className="flex items-center gap-3">
            <TicketPercent className="h-5 w-5" />
            <p className="font-black">Volume progress</p>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-[#dfff45]" style={{ width: `${reorderProgress}%` }} />
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Reach $250 to unlock a preferred wholesale review.</p>
        </div>

        <div className="mt-6 rounded-[24px] bg-white/76 p-4 text-sm leading-6 text-muted-foreground soft-icon">
          Demo cart items are saved on this device. Shopify checkout activates when Storefront credentials are connected.
        </div>

        <Button asChild size="lg" className="mt-6 h-14 w-full rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]"><Link href="/checkout"><CreditCard className="h-5 w-5" /> Checkout</Link></Button>
        <Button variant="ghost" className="mt-3 w-full rounded-full" onClick={() => { clearCart(); setItems([]); }}>Clear cart</Button>
      </aside>
    </div>
  );
}
