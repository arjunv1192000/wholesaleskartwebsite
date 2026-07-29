import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HoverLift } from "@/components/ui/motion";
import type { Collection } from "@/types/shopify";

export function CategoryGrid({ collections }: { collections: Collection[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2" data-card-group>
      {collections.map((collection) => (
        <HoverLift key={collection.id} data-animate-card>
          <Link href={`/products?category=${collection.handle}`} className="neo-panel focus-ring group grid min-h-72 overflow-hidden rounded-[28px] border border-white/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium md:grid-cols-[0.9fr_1.1fr]" data-cursor-hover>
            <div className="relative min-h-56 overflow-hidden rounded-[24px] bg-muted md:min-h-full">
              {collection.image ? (
                <Image src={collection.image.url} alt={collection.image.altText ?? collection.title} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/42 to-transparent" />
              <div className="absolute left-4 top-4 h-10 w-10 rounded-full border border-white/50 bg-white/22 backdrop-blur" />
            </div>
            <div className="flex flex-col justify-end p-6">
              <p className="text-xs font-bold uppercase text-accent">Wholesale category</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight">{collection.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{collection.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold transition-transform group-hover:translate-x-1">
                View assortment <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </HoverLift>
      ))}
    </div>
  );
}
