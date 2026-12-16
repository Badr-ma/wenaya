import { isValidProductPrice, mapBackendProductToProductItem, verifiedReviewAggregate, type BackendPublicProduct } from "./api-adapter";
import { catalogueSortOptions, DEFAULT_CATALOGUE_SORT } from "./catalogue-sort";

const CATALOGUE_PAGE_SIZE = 12;

function boundedInt(value: string | null, fallback: number, max: number): number {
  const parsed = Number(value ?? fallback);
  return Number.isSafeInteger(parsed) ? Math.min(max, Math.max(1, parsed)) : fallback;
}

function normalizeParam(value: string | null): string {
  return value ?? "";
}

function parseListParam(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);
}

function matchesSearch(product: BackendPublicProduct, query: string): boolean {
  if (!query) return true;
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const haystack = [
    product.name,
    product.description ?? "",
    product.category ?? "",
    ...(product.goals ?? []),
    ...(product.topics ?? []),
    product.brand ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

function matchesCategory(
  product: BackendPublicProduct,
  category: string,
): boolean {
  if (!category) return true;
  return facetKey(product.category) === facetKey(category);
}

function matchesAny(
  product: BackendPublicProduct,
  field: "goals" | "topics",
  values: string[],
): boolean {
  if (values.length === 0) return true;
  const productValues = (product[field] ?? []).map(facetKey);
  return values.some((v) => productValues.includes(facetKey(v)));
}

function facetKey(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

export type CatalogueFacet = { value: string; count: number };

function collectFacet(products: BackendPublicProduct[], valuesFor: (p: BackendPublicProduct) => unknown[]) {
  const entries = new Map<string, CatalogueFacet>();
  for (const product of products) {
    const seen = new Set<string>();
    for (const value of valuesFor(product)) {
      const key = facetKey(value);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      const existing = entries.get(key);
      if (existing) existing.count++;
      else entries.set(key, { value: (value as string).trim(), count: 1 });
    }
  }
  return [...entries.values()].sort((a, b) => a.value.localeCompare(b.value));
}

function compareNewest(a: BackendPublicProduct, b: BackendPublicProduct) {
  const dateDifference = Date.parse(b.created_at || "") - Date.parse(a.created_at || "");
  return (Number.isFinite(dateDifference) && dateDifference) || b.id - a.id;
}

function sortProducts(
  products: BackendPublicProduct[],
  sort: string,
): BackendPublicProduct[] {
  const sorted = [...products];
  switch (sort) {
    case "priceLow":
    case "priceHigh":
      sorted.sort((a, b) => {
        const aPrice = isValidProductPrice(a.price) ? a.price : null;
        const bPrice = isValidProductPrice(b.price) ? b.price : null;
        if (aPrice === null || bPrice === null) return Number(aPrice === null) - Number(bPrice === null) || compareNewest(a, b);
        return (aPrice - bPrice) * (sort === "priceLow" ? 1 : -1) || compareNewest(a, b);
      });
      break;
    case "mostPopular":
      sorted.sort((a, b) => (verifiedReviewAggregate(b)?.reviewCount ?? 0) - (verifiedReviewAggregate(a)?.reviewCount ?? 0) || compareNewest(a, b));
      break;
    case "bestRated":
      sorted.sort((a, b) => (verifiedReviewAggregate(b)?.rating ?? 0) - (verifiedReviewAggregate(a)?.rating ?? 0) || compareNewest(a, b));
      break;
    default:
      sorted.sort(compareNewest);
      break;
  }
  return sorted;
}

export function cataloguePage(backendProducts: BackendPublicProduct[], searchParams = new URLSearchParams()) {
  const search = normalizeParam(searchParams.get("search"));
  const category = normalizeParam(searchParams.get("category"));
  const goals = searchParams.has("goals[]") ? searchParams.getAll("goals[]") : parseListParam(searchParams.get("goals"));
  const topics = searchParams.has("topics[]") ? searchParams.getAll("topics[]") : parseListParam(searchParams.get("topics"));
  const requestedSort = normalizeParam(searchParams.get("sort"));
  const page = boundedInt(searchParams.get("page"), 1, Number.MAX_SAFE_INTEGER);
  const limit = boundedInt(searchParams.get("limit"), CATALOGUE_PAGE_SIZE, 100);

  const filtered = backendProducts.filter((p) => {
    if (!matchesSearch(p, search)) return false;
    if (!matchesCategory(p, category)) return false;
    if (!matchesAny(p, "goals", goals)) return false;
    if (!matchesAny(p, "topics", topics)) return false;
    return true;
  });

  const hasVerifiedReviews = backendProducts.some((product) => Boolean(verifiedReviewAggregate(product)));
  const priced = backendProducts.filter((product) => isValidProductPrice(product.price));
  const currencies = new Set(priced.map((product) => facetKey(product.currency)));
  const sortOptions = catalogueSortOptions(hasVerifiedReviews, currencies.size === 1 &&
    !currencies.has("") && new Set(priced.map((product) => product.price)).size > 1);
  const sorted = sortProducts(filtered, sortOptions.includes(requestedSort) ? requestedSort : DEFAULT_CATALOGUE_SORT);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const paginated = sorted.slice(start, start + limit);

  const items = paginated.map((p) => mapBackendProductToProductItem(p));

  return {
    items,
    total,
    catalogueTotal: backendProducts.length,
    hasVerifiedReviews,
    sortOptions,
    facets: {
      categories: collectFacet(backendProducts, (product) => [product.category]),
      goals: collectFacet(backendProducts, (product) => product.goals ?? []),
      topics: collectFacet(backendProducts, (product) => product.topics ?? []),
    },
    page,
    totalPages,
    hasMore: page < totalPages,
  };
}

export type CataloguePage = ReturnType<typeof cataloguePage>;
