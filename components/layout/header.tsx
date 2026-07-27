"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/features/customer/components/auth-modal";
import { useDemoAuth } from "@/features/customer/lib/demo-auth";
import { siteConfig } from "@/lib/constants";

export function Header() {
  const [authOpen, setAuthOpen] = useState(false);
  const { customer } = useDemoAuth();
  const accountLabel = customer?.name || customer?.email.split("@")[0] || "Account";

  return (
    <header className="sticky top-0 z-40 bg-transparent px-4 pt-4">
      <div className="neo-panel mx-auto flex h-16 max-w-[1504px] items-center justify-between gap-3 rounded-[32px] px-4 backdrop-blur-2xl">
        <Link href="/" className="focus-ring flex h-12 items-center gap-2 rounded-[24px] bg-white/60 px-4 text-lg font-black tracking-tight soft-icon" aria-label="wholesaleskart home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-xs text-background">WK</span>
          <span>wholesaleskart</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link key={item.href} href={item.href} className="focus-ring rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition-all hover:bg-white/70 hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/search" className="focus-ring hidden h-12 min-w-[280px] flex-1 max-w-[420px] items-center justify-between rounded-[24px] bg-white px-5 text-sm font-semibold text-muted-foreground shadow-sm md:flex">
          <span>Search products...</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-foreground text-background"><Search className="h-5 w-5" /></span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white soft-icon" aria-label="Cart">
            <Link href="/cart"><ShoppingBag className="h-5 w-5" /></Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-white text-red-500 soft-icon" aria-label="Wishlist">
            <Link href="/wishlist"><Heart className="h-5 w-5 fill-current" /></Link>
          </Button>
          <Button variant="ghost" className="h-12 rounded-[24px] bg-white px-4 soft-icon" aria-label="Open account login" onClick={() => setAuthOpen(true)}>
            <span className="hidden max-w-28 truncate text-sm font-semibold lg:inline">{accountLabel}</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-background">
              {customer ? accountLabel.slice(0, 1).toUpperCase() : <UserRound className="h-5 w-5" />}
            </span>
          </Button>
        </div>

        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full bg-white md:hidden" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" />
            <Dialog.Content className="fixed inset-x-4 top-4 z-50 rounded-lg border bg-white p-4 shadow-soft md:hidden">
              <Dialog.Title className="text-base font-bold">Menu</Dialog.Title>
              <nav className="mt-4 grid gap-1" aria-label="Mobile primary">
                {[...siteConfig.nav, { href: "/search", label: "Search" }, { href: "/wishlist", label: "Wishlist" }, { href: "/cart", label: "Cart" }].map((item) => (
                  <Dialog.Close asChild key={item.href}>
                    <Link href={item.href} className="focus-ring rounded-lg px-3 py-3 text-sm font-semibold">
                      {item.label}
                    </Link>
                  </Dialog.Close>
                ))}
                <Dialog.Close asChild>
                  <button type="button" onClick={() => setAuthOpen(true)} className="focus-ring rounded-lg px-3 py-3 text-left text-sm font-semibold">
                    {customer ? "Account" : "Login / Register"}
                  </button>
                </Dialog.Close>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </header>
  );
}
