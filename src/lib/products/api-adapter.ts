import { httpRequest } from "@/lib/http-request";
/**
 * Public product API adapter — server-side only.
 *
 * Fetches the live catalogue from the Laravel backend and maps it to the
 * Product / ProductItem shapes used by the new-website components.
 */
import { getProductApiBaseUrl } from "./product-api-base";
import type { Product, ProductListItem } from "@/types/product";

export const PUBLIC_SHOP_COMPANY_SLUG = "wenaya-clinic";

export type BackendPublicProduct = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  short_description?: string | null;
  /** Raw API price value: 100× the product's intended MAD price.
   *  Verified 2026-10-22 — backend's actual price is 450 DH but the API
   *  returns `price: 45000` (and 350 DH → `35000` for the second product). */
  price: number;
  currency: string;
  unit_name?: string | null;
  image?: string | null;
  images?: string[];
  availability: "in_stock" | "out_of_stock" | "pre_order" | "limited";
  category?: string | null;
  goals?: string[];
  topics?: string[];
  rating?: number | null;
  reviews?: number;
  /** Explicit attestation from the review source that the aggregate comes from real reviews. */
  reviews_verified?: boolean;
  brand?: string | null;
  created_at?: string | null;
};

export type BackendPublicProductsResponse = {
  error: boolean;
  message: string;
  data: BackendPublicProduct[];
  meta?: {
    product_total_count?: number;
    current_page?: number;
    last_page?: number;
    total?: number;
  };
};

export type BackendPublicProductResponse = {
  error: boolean;
  message: string;
  data: BackendPublicProduct;
};

export function verifiedReviewAggregate(product: BackendPublicProduct): { rating: number; reviewCount: number } | undefined {
  const { rating, reviews, reviews_verified: verified } = product;
  if (verified !== true || typeof rating !== "number" || !Number.isFinite(rating) ||
    rating < 1 || rating > 5 || typeof reviews !== "number" || !Number.isSafeInteger(reviews) || reviews < 1) return undefined;
  return { rating, reviewCount: reviews };
}

function getProductImages(product: BackendPublicProduct): string[] {
  const images = product.images?.filter(Boolean) ?? [];
  return images.length > 0 ? images : product.image ? [product.image] : [];
}

/**
 * Converts a raw V2 public-products API price to the intended MAD price.
 *
 * Data contract (verified 2026-10-22, backend price confirmed as 450 DH):
 * the API returns a value 100× the product's real price — `test-prod`
 * (450 DH) comes back as `price: 45000`, `agnosco-cado-stipes` (350 DH)
 * as `35000`. The displayed MAD price is therefore `raw / 100`
 * (45000 → 450 MAD, 35000 → 350 MAD). Without this conversion, fr-MA
 * formatting renders `45000` as "45.000" (dot thousands separator).
 *
 * Conversion happens ONLY at this adapter seam so every downstream
 * consumer (cards, detail, cart unitPrice, checkout, JSON-LD) receives
 * the intended MAD price exactly once — no double conversion anywhere.
 * Static/canonical products already carry MAD prices and never pass
 * through here. The purchase BFF never sends a price to the backend
 * (slug + quantity only), so this cannot affect payment amounts.
 */
export function apiPriceToMad(rawPrice: number): number {
  return rawPrice / 100;
}

export function isValidProductPrice(price: unknown): price is number {
  return typeof price === "number" && Number.isFinite(price) && price > 0;
}

export function mapBackendProductToProduct(
  product: BackendPublicProduct,
): Product {
  const images = getProductImages(product);
  return {
    id: String(product.id),
    slug: product.slug,
    name: product.name,
    description: product.description ?? "",
    shortDescription: product.short_description ?? undefined,
    brand: product.brand ?? undefined,
    category: product.category ?? "supplements",
    goals: product.goals ?? [],
    topics: product.topics ?? [],
    images: images.map((src) => ({ src, alt: product.name })),
    thumbnail: images[0],
    ...verifiedReviewAggregate(product),
    ...(product.rating == null && product.reviews === 0 ? { reviewCount: 0 } : {}),
    price: isValidProductPrice(product.price) ? apiPriceToMad(product.price) : undefined,
    currency: product.currency ?? "MAD",
    availability: product.availability,
    purchaseUrl: `/produits/${product.slug}`,
    websiteUrl: `/produits/${product.slug}`,
    badges:
      product.availability === "out_of_stock" ? ["Out of stock"] : undefined,
  };
}

export type ProductItem = {
  slug: string;
  title: string;
  desc: string;
  shortDescription?: string;
  brand?: string;
  category?: string;
  rating?: number;
  reviews?: number;
  image: string;
  images?: string[];
  goals: string[];
  topics: string[];
  price?: number;
  currency?: string;
  availability?: "in_stock" | "out_of_stock" | "pre_order" | "limited";
  badges?: string[];
  featured?: boolean;
};

export function mapBackendProductToProductItem(
  product: BackendPublicProduct,
): ProductItem {
  const availability = product.availability;
  const images = getProductImages(product);
  const aggregate = verifiedReviewAggregate(product);
  return {
    slug: product.slug,
    title: product.name,
    desc: product.description ?? "",
    shortDescription: product.short_description ?? undefined,
    brand: product.brand ?? undefined,
    category: product.category ?? undefined,
    ...(aggregate ? { rating: aggregate.rating, reviews: aggregate.reviewCount } : {}),
    image: images[0] ?? "",
    images,
    goals: product.goals ?? [],
    topics: product.topics ?? [],
    price: isValidProductPrice(product.price) ? apiPriceToMad(product.price) : undefined,
    currency: product.currency ?? "MAD",
    availability,
    badges: availability === "out_of_stock" ? ["Out of stock"] : undefined,
    featured: false,
  };
}

export function mapBackendProductToListItem(
  product: BackendPublicProduct,
): ProductListItem {
  const images = getProductImages(product);
  return {
    id: String(product.id),
    slug: product.slug,
    name: product.name,
    description: product.description ?? "",
    shortDescription: product.short_description ?? undefined,
    brand: product.brand ?? undefined,
    category: product.category ?? "supplements",
    goals: product.goals ?? [],
    topics: product.topics ?? [],
    images: images.map((src) => ({ src, alt: product.name })),
    thumbnail: images[0],
    ...verifiedReviewAggregate(product),
    price: isValidProductPrice(product.price) ? apiPriceToMad(product.price) : undefined,
    currency: product.currency ?? "MAD",
    availability: product.availability,
    badges:
      product.availability === "out_of_stock" ? ["Out of stock"] : undefined,
    featured: false,
  };
}

async function fetchPublicProductsPage(base: string, page: number): Promise<BackendPublicProductsResponse> {
  const url = `${base}/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/public/products?limit=100${page > 1 ? `&page=${page}` : ""}`;

  const res = await httpRequest(url, {
    method: "GET",
    credentials: "omit",
    redirect: "error",
    headers: {
      Accept: "application/json",
      "User-Agent": "wenaya-website/1.0 (+https://www.wenaya.com)",
      company: "1",
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Products API returned ${res.status}`);
  }

  const json = (await res.json()) as BackendPublicProductsResponse;
  if (json?.error === true || !Array.isArray(json?.data)) {
    throw new Error("Invalid products API catalogue response");
  }
  return json;
}

export async function fetchPublicProducts(): Promise<BackendPublicProduct[]> {
  const base = getProductApiBaseUrl();
  const first = await fetchPublicProductsPage(base, 1);
  const lastPage = first.meta?.last_page ?? 1;
  if (!Number.isSafeInteger(lastPage) || lastPage < 1 || lastPage > 500 ||
    (first.meta?.current_page !== undefined && first.meta.current_page !== 1)) {
    throw new Error("Invalid products API pagination");
  }
  const products = [...first.data];
  const ids = new Set(products.map(({ id }) => id));
  for (let page = 2; page <= lastPage; page++) {
    const next = await fetchPublicProductsPage(base, page);
    if (next.meta?.current_page !== page || next.meta.last_page !== lastPage || !next.data.length) {
      throw new Error("Incomplete products API pagination");
    }
    for (const product of next.data) {
      if (ids.has(product.id)) throw new Error("Duplicate product across catalogue pages");
      ids.add(product.id);
      products.push(product);
    }
  }
  const total = first.meta?.total ?? first.meta?.product_total_count;
  if (ids.size !== products.length || (total !== undefined && total !== products.length)) {
    throw new Error("Incomplete products API catalogue");
  }
  return products;
}

export async function fetchPublicProductBySlug(
  slug: string,
): Promise<BackendPublicProduct | null> {
  const base = getProductApiBaseUrl();
  const url = `${base}/api/v2/${PUBLIC_SHOP_COMPANY_SLUG}/public/products/${encodeURIComponent(slug)}`;

  const res = await httpRequest(url, {
    method: "GET",
    credentials: "omit",
    redirect: "error",
    headers: {
      Accept: "application/json",
      "User-Agent": "wenaya-website/1.0 (+https://www.wenaya.com)",
      company: "1",
    },
    next: { revalidate: 60 },
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Product API returned ${res.status}`);
  }

  const json = (await res.json()) as BackendPublicProductResponse;
  if (json?.error === true || !json?.data || json.data.slug !== slug) {
    throw new Error("Invalid products API detail response");
  }
  return json.data;
}
