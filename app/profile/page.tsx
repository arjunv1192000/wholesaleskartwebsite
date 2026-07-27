import type { Metadata } from "next";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/features/content/components/page-hero";

export const metadata: Metadata = { title: "Profile", description: "Manage wholesale customer profile details." };

export default function ProfilePage() {
  return (
    <>
      <PageHero eyebrow="Profile" title="Buyer details and preferences." description="Maintain customer information for Shopify customer workflows and wholesale approvals." />
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-2xl rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
        <Card>
          <CardHeader><h2 className="text-xl font-black">Company profile</h2></CardHeader>
          <CardContent>
            <form className="grid gap-5">
              <div className="grid gap-2"><Label htmlFor="company">Company</Label><Input id="company" name="company" defaultValue="Acme Retail Group" /></div>
              <div className="grid gap-2"><Label htmlFor="buyer">Buyer name</Label><Input id="buyer" name="buyer" defaultValue="Avery Morgan" /></div>
              <div className="grid gap-2"><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" defaultValue="buyer@example.com" /></div>
              <Button type="submit" size="lg">Save profile</Button>
            </form>
          </CardContent>
        </Card>
        </div>
      </section>
    </>
  );
}
