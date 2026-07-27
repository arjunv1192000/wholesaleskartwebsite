"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Filter, PackageSearch, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/features/catalog/components/product-card";
import { formatMoney } from "@/lib/utils";
import type { Collection, Product } from "@/types/shopify";

type SortKey = "featured" | "price-asc" | "price-desc" | "name-asc" | "newest";

type ProductBrowserProps = {
  products: Product[];
  collections: Collection[];
};

const priceOf = (product: Product) => Number(product.priceRange.minVariantPrice.amount);
const slug = (value: string) => value.toLowerCase().replaceAll(" ", "-");

export function ProductBrowser({ products, collections }: ProductBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";
  const sort = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const availability = searchParams.get("availability") ?? "all";
  const maxCatalogPrice = Math.ceil(Math.max(...products.map(priceOf), 250));
  const minPrice = Number(searchParams.get("min") ?? 0);
  const maxPrice = Number(searchParams.get("max") ?? maxCatalogPrice);

  const categoryOptions = useMemo(() => {
    const productTypes = products.map((product) => ({ handle: slug(product.productType), title: product.productType })).filter((item) => item.title);
    const merged = [...collections.map((item) => ({ handle: item.handle, title: item.title })), ...productTypes];
    return Array.from(new Map(merged.map((item) => [item.handle, item])).values());
  }, [collections, products]);

  const updateParams = (updates: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "" || value === "all" || value === "featured" || Number.isNaN(value)) {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });
    startTransition(() => router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false }));
  };

  const resetFilters = () => updateParams({ q: null, category: null, sort: null, availability: null, min: null, max: null });

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const normalizedCategory = category.toLowerCase();

    const result = products.filter((product) => {
      const searchable = [product.title, product.vendor, product.productType, product.description, ...product.tags].join(" ").toLowerCase();
      const matchesSearch = !normalizedQuery || searchable.includes(normalizedQuery);
      const matchesCategory =
        category === "all" ||
        slug(product.productType) === normalizedCategory ||
        product.tags.some((tag) => slug(tag) === normalizedCategory);
      const price = priceOf(product);
      const matchesPrice = price >= minPrice && price <= maxPrice;
      const inStock = product.variants.nodes.some((variant) => variant.availableForSale);
      const matchesAvailability = availability === "all" || (availability === "in-stock" ? inStock : !inStock);
      return matchesSearch && matchesCategory && matchesPrice && matchesAvailability;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-asc") return priceOf(a) - priceOf(b);
      if (sort === "price-desc") return priceOf(b) - priceOf(a);
      if (sort === "name-asc") return a.title.localeCompare(b.title);
      if (sort === "newest") return Number(b.tags.includes("new")) - Number(a.tags.includes("new"));
      return Number(b.tags.includes("best-seller")) - Number(a.tags.includes("best-seller"));
    });
  }, [availability, category, maxPrice, minPrice, products, query, sort]);

  const activeFilterCount = [query, category !== "all" ? category : "", sort !== "featured" ? sort : "", availability !== "all" ? availability : "", minPrice > 0 ? minPrice : "", maxPrice < maxCatalogPrice ? maxPrice : ""].filter(Boolean).length;

  const filterControls = (
    <div className="grid gap-6">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-black">Filters</h2>
          <Button type="button" variant="ghost" size="sm" className="rounded-full" onClick={resetFilters}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
        <label htmlFor="product-search" className="sr-only">Search products</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="product-search"
            value={query}
            onChange={(event) => updateParams({ q: event.target.value })}
            placeholder="Search products..."
            className="pl-11"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-black uppercase text-muted-foreground">Category</legend>
        <div className="flex flex-wrap gap-2">
          {[{ handle: "all", title: "All" }, ...categoryOptions].map((item) => {
            const selected = category === item.handle || (category === "all" && item.handle === "all");
            return (
              <button
                key={item.handle}
                type="button"
                onClick={() => updateParams({ category: item.handle })}
                className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition-all ${selected ? "bg-foreground text-background" : "bg-white/78 text-foreground soft-icon hover:bg-white"}`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-black uppercase text-muted-foreground">Wholesale price</legend>
        <div className="grid gap-3 rounded-[24px] bg-white/70 p-4 soft-icon">
          <div className="flex items-center justify-between text-sm font-bold">
            <span>{formatMoney(minPrice)}</span>
            <span>{formatMoney(maxPrice)}</span>
          </div>
          <label className="sr-only" htmlFor="min-price">Minimum price</label>
          <input id="min-price" type="range" min={0} max={maxCatalogPrice} value={minPrice} onChange={(event) => updateParams({ min: Number(event.target.value) })} className="accent-foreground" />
          <label className="sr-only" htmlFor="max-price">Maximum price</label>
          <input id="max-price" type="range" min={0} max={maxCatalogPrice} value={maxPrice} onChange={(event) => updateParams({ max: Number(event.target.value) })} className="accent-foreground" />
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-black uppercase text-muted-foreground">Availability</legend>
        <div className="grid gap-2">
          {[
            ["all", "All products"],
            ["in-stock", "In stock"],
            ["out-of-stock", "Out of stock"]
          ].map(([value, label]) => (
            <label key={value} className="flex cursor-pointer items-center gap-3 rounded-full bg-white/72 px-4 py-3 text-sm font-bold soft-icon">
              <input type="radio" name="availability" checked={availability === value} onChange={() => updateParams({ availability: value })} className="h-4 w-4 accent-black" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
      <aside className="neo-panel hidden self-start rounded-[28px] border border-white/70 p-6 lg:block">{filterControls}</aside>

      <div className="grid gap-5">
        <div className="neo-panel flex flex-col gap-4 rounded-[28px] border border-white/70 p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Button type="button" variant="ghost" className="rounded-full bg-white lg:hidden" onClick={() => setMobileFiltersOpen(true)}>
              <SlidersHorizontal className="h-5 w-5" /> Filters
            </Button>
            <div>
              <p className="text-sm font-bold text-muted-foreground">{filteredProducts.length} products found</p>
              <p className="text-xs text-muted-foreground">{activeFilterCount ? `${activeFilterCount} active filters` : "Showing the full wholesale catalog"}</p>
            </div>
          </div>
          <label className="flex items-center gap-3 text-sm font-bold">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="sr-only md:not-sr-only">Sort</span>
            <select
              value={sort}
              onChange={(event) => updateParams({ sort: event.target.value })}
              className="focus-ring h-12 rounded-full border border-white/70 bg-white px-4 text-sm font-bold soft-icon"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </label>
        </div>

        <div aria-busy={isPending}>
          {isPending ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-96 animate-pulse rounded-[28px] bg-white/70 soft-icon" />
              ))}
            </div>
          ) : filteredProducts.length ? (
            <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <EmptyState icon={PackageSearch} title="No products match those filters" description="Adjust your category, price range, search, or availability filters." action={{ label: "Reset filters", href: "/products" }} />
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileFiltersOpen ? (
          <motion.div className="fixed inset-0 z-50 bg-foreground/20 p-4 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.aside className="neo-panel ml-auto h-full max-w-sm overflow-y-auto rounded-[32px] border border-white/70 p-6" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 80, opacity: 0 }}>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-black">Product filters</h2>
                <Button type="button" variant="ghost" size="icon" className="rounded-full bg-white" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              {filterControls}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
