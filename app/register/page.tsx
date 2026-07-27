import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AuthForm } from "@/features/customer/components/auth-form";
import { PageHero } from "@/features/content/components/page-hero";

export const metadata: Metadata = { title: "Register", description: "Create a wholesale customer account." };

export default function RegisterPage() {
  return (
    <>
      <PageHero eyebrow="Buyer access" title="Create a wholesale account." description="Give approved buyers a premium account experience backed by Shopify customer operations." />
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-xl rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
          <Card><CardHeader><h2 className="text-xl font-black">Register</h2></CardHeader><CardContent><AuthForm mode="register" /><p className="mt-5 text-sm text-muted-foreground">Already approved? <Link className="font-bold text-foreground underline" href="/login">Sign in</Link></p></CardContent></Card>
        </div>
      </section>
    </>
  );
}
