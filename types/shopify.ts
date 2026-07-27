export type ShopifyMoney = {
  amount: string;
  currencyCode: string;
};

export type ShopifyImage = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type ShopifyConnection<T> = {
  nodes: T[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  price: ShopifyMoney;
  selectedOptions: Array<{ name: string; value: string }>;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  featuredImage: ShopifyImage | null;
  priceRange: {
    minVariantPrice: ShopifyMoney;
    maxVariantPrice: ShopifyMoney;
  };
  variants: ShopifyConnection<ProductVariant>;
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ShopifyImage | null;
};

export type CartLineInput = {
  merchandiseId: string;
  quantity: number;
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    totalAmount: ShopifyMoney;
    subtotalAmount: ShopifyMoney;
  };
  lines: ShopifyConnection<{
    id: string;
    quantity: number;
    merchandise: {
      id: string;
      title: string;
      price: ShopifyMoney;
      product: {
        title: string;
        handle: string;
        featuredImage: ShopifyImage | null;
      };
    };
  }>;
};

export type CustomerAccessToken = {
  accessToken: string;
  expiresAt: string;
};
