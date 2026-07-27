"use client";

import type { Product, ShopifyImage, ShopifyMoney } from "@/types/shopify";

export type LocalCartItem = {
  productId: string;
  variantId: string;
  handle: string;
  title: string;
  variantTitle: string;
  quantity: number;
  price: ShopifyMoney;
  image: ShopifyImage | null;
};

export type LocalWishlistItem = {
  productId: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  description: string;
  price: ShopifyMoney;
  image: ShopifyImage | null;
};

const cartKey = "wholesaleskart-cart";
const wishlistKey = "wholesaleskart-wishlist";
const commerceEvent = "wholesaleskart-commerce";

const read = <T,>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? JSON.stringify(fallback)) as T;
  } catch {
    return fallback;
  }
};

const write = <T,>(key: string, value: T) => {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(commerceEvent));
};

export const readCart = () => read<LocalCartItem[]>(cartKey, []);
export const readWishlist = () => read<LocalWishlistItem[]>(wishlistKey, []);

export function addCartItem(item: LocalCartItem) {
  const existing = readCart();
  const next = existing.some((cartItem) => cartItem.variantId === item.variantId)
    ? existing.map((cartItem) => cartItem.variantId === item.variantId ? { ...cartItem, quantity: cartItem.quantity + item.quantity } : cartItem)
    : [...existing, item];
  write(cartKey, next);
  return next;
}

export function updateCartItemQuantity(variantId: string, quantity: number) {
  const next = readCart().map((item) => item.variantId === variantId ? { ...item, quantity: Math.max(1, quantity) } : item);
  write(cartKey, next);
  return next;
}

export function removeCartItem(variantId: string) {
  const next = readCart().filter((item) => item.variantId !== variantId);
  write(cartKey, next);
  return next;
}

export function clearCart() {
  write(cartKey, []);
}

export function productToWishlistItem(product: Product): LocalWishlistItem {
  return {
    productId: product.id,
    handle: product.handle,
    title: product.title,
    vendor: product.vendor,
    productType: product.productType,
    description: product.description,
    price: product.priceRange.minVariantPrice,
    image: product.featuredImage
  };
}

export function toggleWishlistItem(item: LocalWishlistItem) {
  const existing = readWishlist();
  const exists = existing.some((wishlistItem) => wishlistItem.productId === item.productId);
  const next = exists ? existing.filter((wishlistItem) => wishlistItem.productId !== item.productId) : [...existing, item];
  write(wishlistKey, next);
  return !exists;
}

export function removeWishlistItem(productId: string) {
  const next = readWishlist().filter((item) => item.productId !== productId);
  write(wishlistKey, next);
  return next;
}

export function isWishlisted(productId: string) {
  return readWishlist().some((item) => item.productId === productId);
}

export function subscribeCommerce(callback: () => void) {
  window.addEventListener(commerceEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(commerceEvent, callback);
    window.removeEventListener("storage", callback);
  };
}
