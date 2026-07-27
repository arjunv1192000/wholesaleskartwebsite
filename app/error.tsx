"use client";

import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-black tracking-tight">We hit a checkout-lane snag.</h1>
      <p className="mt-4 max-w-lg text-muted-foreground">{error.message}</p>
      <Button onClick={reset} className="mt-8">Try again</Button>
    </section>
  );
}
