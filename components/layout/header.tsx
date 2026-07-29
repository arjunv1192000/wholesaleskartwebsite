"use client";

import Link from "next/link";
import { Heart, Home, Info, Mail, Menu, PackageSearch, Search, ShoppingBag, Shapes, UserRound, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { type ComponentProps, useState } from "react";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/features/customer/components/auth-modal";
import { useDemoAuth } from "@/features/customer/lib/demo-auth";
import { siteConfig } from "@/lib/constants";

const mobileNavIcons = {
  "/": Home,
  "/categories": Shapes,
  "/products": PackageSearch,
  "/about": Info,
  "/contact": Mail,
  "/search": Search,
  "/wishlist": Heart,
  "/cart": ShoppingBag
};

export function Header() {
  const [authOpen, setAuthOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { customer } = useDemoAuth();
  const accountLabel = customer?.name || customer?.email.split("@")[0] || "Account";
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 18);
  });

  return (
    <motion.header className="sticky top-0 z-40 bg-transparent px-4 pt-4" data-cursor-hover>
      <motion.div
        className="neo-panel mx-auto flex h-16 max-w-[1504px] items-center justify-between gap-3 rounded-[32px] px-4 backdrop-blur-2xl"
        animate={{
          backgroundColor: scrolled ? "rgb(255 255 255 / 0.9)" : "rgb(255 255 255 / 0.78)",
          boxShadow: scrolled ? "0 24px 72px -48px rgb(15 23 42 / 0.72)" : "22px 22px 54px rgb(86 101 91 / 0.14), -18px -18px 48px rgb(255 255 255 / 0.72), inset 1px 1px 0 rgb(255 255 255 / 0.7)",
          y: scrolled ? -2 : 0
        }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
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
            <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-lg md:hidden" />
            <Dialog.Content className="fixed inset-x-3 top-3 z-50 max-h-[calc(100svh-1.5rem)] overflow-y-auto rounded-[30px] border border-white/90 bg-[#f7faf5]/95 p-3 shadow-premium backdrop-blur-xl md:hidden">
              <div className="rounded-[24px] border border-white/90 bg-white/96 p-4 shadow-[0_18px_42px_rgb(15_23_42_/_0.12)]">
                <div className="flex items-center justify-between gap-3">
                  <Dialog.Title className="flex items-center gap-3 text-base font-black">
                    <span className="grid h-11 w-11 place-items-center rounded-[18px] bg-foreground text-sm text-background shadow-premium">WK</span>
                    <span>
                      wholesaleskart
                      <span className="block text-xs font-bold text-muted-foreground">Wholesale mobile accessories</span>
                    </span>
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 rounded-full bg-white shadow-[0_8px_20px_rgb(15_23_42_/_0.12)]" aria-label="Close menu">
                      <X className="h-5 w-5" />
                    </Button>
                  </Dialog.Close>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { href: "/search", label: "Search", icon: Search },
                    { href: "/wishlist", label: "Wishlist", icon: Heart },
                    { href: "/cart", label: "Cart", icon: ShoppingBag }
                  ].map((item) => (
                    <Dialog.Close asChild key={item.href}>
                      <Link href={item.href} className="focus-ring grid min-h-20 place-items-center rounded-[22px] bg-white px-2 py-3 text-center text-xs font-black shadow-[0_10px_24px_rgb(15_23_42_/_0.08)]">
                        <item.icon className={`mb-2 h-5 w-5 ${item.href === "/wishlist" ? "text-red-500" : ""}`} />
                        {item.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                </div>
              </div>

              <nav className="mt-3 grid gap-2" aria-label="Mobile primary">
                {siteConfig.nav.map((item) => {
                  const Icon = mobileNavIcons[item.href as keyof typeof mobileNavIcons] ?? ArrowIconFallback;
                  return (
                  <Dialog.Close asChild key={item.href}>
                    <Link href={item.href} className="focus-ring group flex items-center justify-between rounded-[24px] border border-white/90 bg-[#f9fbf7] px-4 py-3 text-sm font-black shadow-[0_12px_28px_rgb(15_23_42_/_0.10)] transition-all hover:bg-white">
                      <span className="inline-flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-[16px] bg-foreground text-background transition-transform group-hover:rotate-3">
                          <Icon className="h-4 w-4" />
                        </span>
                        {item.label}
                      </span>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-foreground shadow-[0_8px_18px_rgb(15_23_42_/_0.10)]">
                        <ArrowIconFallback className="h-4 w-4" />
                      </span>
                    </Link>
                  </Dialog.Close>
                  );
                })}
                <Dialog.Close asChild>
                  <button type="button" onClick={() => setAuthOpen(true)} className="focus-ring mt-1 flex items-center justify-between rounded-[24px] bg-[#dfff45] px-4 py-3 text-left text-sm font-black text-foreground shadow-premium">
                    <span className="inline-flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-foreground text-background">
                        <UserRound className="h-4 w-4" />
                      </span>
                      {customer ? "Account" : "Login / Register"}
                    </span>
                    <ArrowIconFallback className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </motion.div>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} />
    </motion.header>
  );
}

function ArrowIconFallback(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
