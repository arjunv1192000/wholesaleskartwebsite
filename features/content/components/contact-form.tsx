"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [inquiryType, setInquiryType] = useState("buyer-access");

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <fieldset className="grid gap-3">
        <legend className="text-sm font-black uppercase text-muted-foreground">Inquiry type</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            ["buyer-access", "Buyer access"],
            ["pricing", "Volume pricing"],
            ["support", "Order support"]
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setInquiryType(value)}
              className={`focus-ring rounded-full px-4 py-3 text-sm font-black transition-all ${inquiryType === value ? "bg-foreground text-background" : "bg-white/78 soft-icon hover:bg-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input type="hidden" name="inquiryType" value={inquiryType} />
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required placeholder="Avery Morgan" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" autoComplete="organization" required placeholder="Acme Retail Group" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="buyer@example.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 014 7720" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="orderSize">Estimated order size</Label>
          <select id="orderSize" name="orderSize" className="focus-ring h-12 rounded-[24px] border border-white/70 bg-white/86 px-5 text-sm font-black shadow-sm">
            <option>24-100 units</option>
            <option>100-500 units</option>
            <option>500-2,000 units</option>
            <option>2,000+ units</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="timeline">Timeline</Label>
          <select id="timeline" name="timeline" className="focus-ring h-12 rounded-[24px] border border-white/70 bg-white/86 px-5 text-sm font-black shadow-sm">
            <option>This week</option>
            <option>Next 30 days</option>
            <option>This quarter</option>
            <option>Planning ahead</option>
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required placeholder="Tell us about your assortment, buyer needs, products, timeline, or Shopify setup." />
      </div>
      {sent ? (
        <p className="flex items-center gap-3 rounded-[24px] bg-white/82 p-4 text-sm font-black soft-icon">
          <CheckCircle2 className="h-5 w-5 text-foreground" /> Thanks. Your wholesale inquiry has been queued.
        </p>
      ) : null}
      <Button type="submit" size="lg" className="h-14 rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]"><Send className="h-5 w-5" /> Send inquiry</Button>
    </form>
  );
}
