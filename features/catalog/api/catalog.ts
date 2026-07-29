import { demoImage, demoMoney, getCollections, getProduct, getProducts } from "@/lib/shopify";
import type { Collection, Product } from "@/types/shopify";

const demoCatalog = [
  { title: "Galaxy S26 Ultra Armor Case", type: "Phone Cases", category: "phone-cases", price: 6, max: 11, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["galaxy-s26-ultra", "galaxy-s25-ultra", "samsung"] },
  { title: "Redmi Note 15 Pro Clear Case", type: "Phone Cases", category: "phone-cases", price: 4, max: 8, image: "https://images.unsplash.com/photo-1601972602237-8c79241e468b?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["redmi-note-15-pro-5g", "redmi-note-15-5g", "redmi"] },
  { title: "Realme GT 7 Pro MagSafe Case", type: "Phone Cases", category: "phone-cases", price: 7, max: 13, image: "https://images.unsplash.com/photo-1601593346740-925612772716?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["realme-gt-7-pro", "realme-gt-neo-7", "realme"] },
  { title: "Oppo Reno 15 Tempered Glass", type: "Screen Guards", category: "screen-guards", price: 3, max: 6, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["oppo-reno-15-pro", "oppo-reno-15", "oppo"] },
  { title: "Vivo X300 Privacy Screen Guard", type: "Screen Guards", category: "screen-guards", price: 5, max: 9, image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["vivo-x300-ultra", "vivo-x300-pro", "vivo"] },
  { title: "Samsung Z Fold 7 Lens Protector", type: "Lens Protectors", category: "lens-protectors", price: 3, max: 7, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["galaxy-z-fold-7", "galaxy-z-flip-7", "samsung"] },
  { title: "Universal 65W GaN Fast Charger", type: "Chargers", category: "chargers", price: 12, max: 20, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["samsung", "redmi", "realme", "oppo", "vivo"] },
  { title: "Type-C Braided Cable 1.5m Pack", type: "Cables", category: "cables", price: 2, max: 5, image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["type-c", "android", "samsung", "redmi", "realme", "oppo", "vivo"] },
  { title: "Car Magnetic Phone Mount", type: "Mounts", category: "mounts", price: 8, max: 14, image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["universal", "car-accessory"] },
  { title: "Retail Screen Guard Applicator Kit", type: "Tools", category: "tools", price: 18, max: 28, image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["screen-guard", "retail-tool"] },
  { title: "Phone Cleaning Microfiber Kit", type: "Tools", category: "tools", price: 4, max: 8, image: "https://images.unsplash.com/photo-1587135991058-8816b028691f?q=80&w=1200&auto=format&fit=crop", tag: "new", models: ["cleaning-kit", "phone-care"] },
  { title: "Wholesale Accessory Starter Bundle", type: "Bundles", category: "bundles", price: 75, max: 120, image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop", tag: "best-seller", models: ["phone-cases", "screen-guards", "chargers", "cables"] }
];

export const demoProducts: Product[] = demoCatalog.map((item, index) => ({
  id: `demo-product-${index}`,
  handle: item.title.toLowerCase().replaceAll(" ", "-"),
  title: item.title,
  description:
    "Wholesale-ready mobile accessory stock for phone shops, resellers, and repair counters, with retail packaging and fast-moving model compatibility.",
  vendor: "wholesaleskart",
  productType: item.type,
  tags: ["wholesale", "mobile-accessories", item.tag, item.category, ...item.models],
  featuredImage: {
    ...demoImage,
    url: item.image
  },
  priceRange: {
    minVariantPrice: demoMoney(item.price),
    maxVariantPrice: demoMoney(item.max)
  },
  variants: {
    nodes: [
      { id: `demo-variant-${index}-24`, title: "24 unit case", availableForSale: index !== 9, quantityAvailable: 240, price: demoMoney(item.price), selectedOptions: [{ name: "Pack", value: "24 units" }] },
      { id: `demo-variant-${index}-48`, title: "48 unit case", availableForSale: index !== 9, quantityAvailable: 160, price: demoMoney(Math.round(item.price * 1.86)), selectedOptions: [{ name: "Pack", value: "48 units" }] },
      { id: `demo-variant-${index}-96`, title: "96 unit pallet", availableForSale: index !== 9 && index !== 4, quantityAvailable: index === 4 ? 0 : 80, price: demoMoney(Math.round(item.price * 3.48)), selectedOptions: [{ name: "Pack", value: "96 units" }] }
    ]
  }
}));

export const demoCollections: Collection[] = [
  { id: "c1", handle: "phone-cases", title: "Phone Cases", description: "TPU, clear, armor, MagSafe-style, and model-specific cases for Samsung, Redmi, Realme, Oppo, and Vivo.", image: demoProducts[0].featuredImage },
  { id: "c2", handle: "screen-guards", title: "Screen Guards", description: "Tempered glass, privacy glass, edge-to-edge protectors, and retail applicator-ready screen stock.", image: demoProducts[3].featuredImage },
  { id: "c3", handle: "chargers", title: "Chargers & Cables", description: "Fast chargers, Type-C cables, braided cables, and everyday charging accessories.", image: demoProducts[6].featuredImage },
  { id: "c4", handle: "lens-protectors", title: "Lens Protectors", description: "Camera lens protectors and protection packs for flagship and foldable smartphone models.", image: demoProducts[5].featuredImage },
  { id: "c5", handle: "tools", title: "Retail Tools", description: "Cleaning kits, screen guard applicators, counter tools, and shop-ready accessory supplies.", image: demoProducts[9].featuredImage },
  { id: "c6", handle: "bundles", title: "Starter Bundles", description: "Mixed wholesale bundles for mobile shops, repair stores, and new accessory counters.", image: demoProducts[11].featuredImage }
];

export async function fetchProducts(query?: string) {
  try {
    return await getProducts(24, query);
  } catch {
    const term = query?.toLowerCase();
    return term ? demoProducts.filter((product) => product.title.toLowerCase().includes(term) || product.productType.toLowerCase().includes(term)) : demoProducts;
  }
}

export async function fetchProduct(handle: string) {
  try {
    return await getProduct(handle);
  } catch {
    return demoProducts.find((product) => product.handle === handle) ?? null;
  }
}

export async function fetchCollections() {
  try {
    return await getCollections(20);
  } catch {
    return demoCollections;
  }
}
