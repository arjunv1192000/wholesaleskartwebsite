import Link from "next/link";
import { ArrowRight, BadgeCheck, Instagram, Linkedin, Mail, MapPin, Phone, ShoppingBag, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/products", label: "Products" }
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" }
];

export function Footer() {
  return (
    <footer className="px-4 pb-6 pt-4">
      <div className="mx-auto max-w-[1504px] rounded-[44px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
        <div className="neo-panel relative overflow-hidden rounded-[36px] border border-white/70 p-6 md:p-8">
          <div className="absolute inset-0 luxury-grid opacity-25" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
            <div>
              <Link href="/" className="focus-ring inline-flex items-center gap-3 rounded-[24px]">
                <span className="grid h-14 w-14 place-items-center rounded-[20px] bg-foreground text-lg font-black text-background shadow-premium">WK</span>
                <span className="text-2xl font-black tracking-tight">wholesaleskart</span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
                Premium wholesale operations for teams that need elegant procurement, fast checkout, and reliable B2B ordering.
              </p>
              <div className="mt-6 flex gap-3">
                {[Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <Link key={index} href="/contact" className="focus-ring grid h-11 w-11 place-items-center rounded-full bg-white soft-icon" aria-label="Social link">
                    <Icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>

            <nav className="grid content-start gap-2 text-sm" aria-label="Company footer">
              <p className="mb-2 text-sm font-black uppercase text-muted-foreground">Company</p>
              {companyLinks.map((link) => (
                <Link key={link.href} href={link.href} className="focus-ring rounded-full px-3 py-2 font-bold text-muted-foreground hover:bg-white hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav className="grid content-start gap-2 text-sm" aria-label="Legal footer">
              <p className="mb-2 text-sm font-black uppercase text-muted-foreground">Legal</p>
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="focus-ring rounded-full px-3 py-2 font-bold text-muted-foreground hover:bg-white hover:text-foreground">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="neo-panel rounded-[28px] border border-white/70 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#dfff45]"><ShoppingBag className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-black uppercase text-muted-foreground">Buyer desk</p>
                  <p className="font-black">Launch a wholesale order</p>
                </div>
              </div>
              <Button asChild className="mt-5 h-12 w-full rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]">
                <Link href="/contact">Request access <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-8 grid gap-4 border-t border-white/70 pt-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <address className="grid gap-3 text-sm not-italic text-muted-foreground md:grid-cols-3">
              <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-3 soft-icon"><MapPin className="h-4 w-4" /> New York, NY</span>
              <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-3 soft-icon"><Phone className="h-4 w-4" /> +1 555 014 7720</span>
              <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-3 soft-icon"><Mail className="h-4 w-4" /> hello@wholesaleskart.com</span>
            </address>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-3 text-sm font-bold text-muted-foreground soft-icon">
              <BadgeCheck className="h-4 w-4 text-foreground" /> Shopify-ready custom storefront
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 px-4 pt-5 text-xs font-bold text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© 2026 wholesaleskart. All rights reserved.</p>
          <p>Built for premium B2B commerce.</p>
        </div>
      </div>
    </footer>
  );
}
