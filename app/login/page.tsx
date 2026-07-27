import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AuthForm } from "@/features/customer/components/auth-form";
import { PageHero } from "@/features/content/components/page-hero";

export const metadata: Metadata = { title: "Login", description: "Sign in to your wholesale customer account." };

export default function LoginPage() {
  return (
    <>
      <PageHero eyebrow="Customer login" title="Welcome back." description="Access orders, profile details, saved products, and Shopify customer checkout workflows." />
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-xl rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
          <Card><CardHeader><h2 className="text-xl font-black">Sign in</h2></CardHeader><CardContent><AuthForm mode="login" /><p className="mt-5 text-sm text-muted-foreground">New buyer? <Link className="font-bold text-foreground underline" href="/register">Create an account</Link></p></CardContent></Card>
        </div>
      </section>
    </>
  );
}
