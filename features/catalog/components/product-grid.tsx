import { PackageSearch } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCard } from "@/features/catalog/components/product-card";
import type { Product } from "@/types/shopify";

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) {
    return <EmptyState icon={PackageSearch} title="No products found" description="Try another category, keyword, or wholesale program." action={{ label: "Browse categories", href: "/categories" }} />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-card-group>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
