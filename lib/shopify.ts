import type {
  Cart,
  CartLineInput,
  Collection,
  CustomerAccessToken,
  Product,
  ShopifyConnection,
  ShopifyImage,
  ShopifyMoney
} from "@/types/shopify";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ?? "2026-04";

export class ShopifyError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ShopifyError";
  }
}

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  if (!domain || !token) {
    throw new ShopifyError("Shopify Storefront credentials are missing.");
  }

  const response = await fetch(`https://${domain}/api/${apiVersion}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 }
  });

  const json = (await response.json()) as GraphQLResponse<T>;
  if (!response.ok || json.errors?.length) {
    throw new ShopifyError(json.errors?.[0]?.message ?? "Shopify request failed.", response.status);
  }

  if (!json.data) throw new ShopifyError("Shopify returned an empty response.");
  return json.data;
}

const imageFragment = `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

const moneyFragment = `
  fragment MoneyFields on MoneyV2 {
    amount
    currencyCode
  }
`;

const productFragment = `
  ${imageFragment}
  ${moneyFragment}
  fragment ProductFields on Product {
    id
    handle
    title
    description
    vendor
    productType
    tags
    featuredImage { ...ImageFields }
    priceRange {
      minVariantPrice { ...MoneyFields }
      maxVariantPrice { ...MoneyFields }
    }
    variants(first: 20) {
      nodes {
        id
        title
        availableForSale
        quantityAvailable
        price { ...MoneyFields }
        selectedOptions { name value }
      }
    }
  }
`;

export async function getProducts(first = 12, query?: string) {
  const data = await shopifyFetch<{ products: ShopifyConnection<Product> }>(
    `${productFragment}
    query Products($first: Int!, $query: String) {
      products(first: $first, query: $query, sortKey: BEST_SELLING) {
        nodes { ...ProductFields }
      }
    }`,
    { first, query }
  );
  return data.products.nodes;
}

export async function getProduct(handle: string) {
  const data = await shopifyFetch<{ product: Product | null }>(
    `${productFragment}
    query Product($handle: String!) {
      product(handle: $handle) { ...ProductFields }
    }`,
    { handle }
  );
  return data.product;
}

export async function getCollections(first = 12) {
  const data = await shopifyFetch<{ collections: ShopifyConnection<Collection> }>(
    `${imageFragment}
    query Collections($first: Int!) {
      collections(first: $first, sortKey: TITLE) {
        nodes {
          id
          handle
          title
          description
          image { ...ImageFields }
        }
      }
    }`,
    { first }
  );
  return data.collections.nodes;
}

export async function createCart(lines: CartLineInput[] = []) {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart; userErrors: Array<{ message: string }> } }>(
    `${moneyFragment}
    mutation CartCreate($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) {
        cart {
          id
          checkoutUrl
          totalQuantity
          cost { totalAmount { ...MoneyFields } subtotalAmount { ...MoneyFields } }
          lines(first: 50) { nodes { id quantity merchandise { ... on ProductVariant { id title price { ...MoneyFields } product { title handle featuredImage { url altText width height } } } } } }
        }
        userErrors { message }
      }
    }`,
    { lines }
  );
  const error = data.cartCreate.userErrors[0];
  if (error) throw new ShopifyError(error.message);
  return data.cartCreate.cart;
}

export async function createCustomerAccessToken(email: string, password: string) {
  const data = await shopifyFetch<{ customerAccessTokenCreate: { customerAccessToken: CustomerAccessToken | null; customerUserErrors: Array<{ message: string }> } }>(
    `mutation CustomerAccessTokenCreate($email: String!, $password: String!) {
      customerAccessTokenCreate(input: { email: $email, password: $password }) {
        customerAccessToken { accessToken expiresAt }
        customerUserErrors { message }
      }
    }`,
    { email, password }
  );
  const error = data.customerAccessTokenCreate.customerUserErrors[0];
  if (error) throw new ShopifyError(error.message);
  return data.customerAccessTokenCreate.customerAccessToken;
}

export const demoImage: ShopifyImage = {
  url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1400&auto=format&fit=crop",
  altText: "Premium retail display",
  width: 1400,
  height: 934
};

export const demoMoney = (amount: number): ShopifyMoney => ({ amount: String(amount), currencyCode: "USD" });
