import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchProduct, fetchProducts } from "@/features/catalog/api/catalog";
import { ProductDetailClient } from "@/features/catalog/components/product-detail-client";

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await params;
  const product = await fetchProduct(handle);
  return { title: product?.title ?? "Product", description: product?.description ?? "Wholesale product details." };
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const [product, products] = await Promise.all([fetchProduct(handle), fetchProducts()]);
  if (!product) notFound();

  const relatedProducts = products
    .filter((item) => item.handle !== product.handle)
    .filter((item) => item.productType === product.productType || item.tags.some((tag) => product.tags.includes(tag)))
    .slice(0, 6);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
