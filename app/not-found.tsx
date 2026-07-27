import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-bold uppercase text-accent">404</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">This shelf is empty.</h1>
      <p className="mt-4 max-w-lg text-muted-foreground">The page you are looking for may have moved or is no longer available.</p>
      <Button asChild className="mt-8">
        <Link href="/products">Browse products</Link>
      </Button>
    </section>
  );
}
