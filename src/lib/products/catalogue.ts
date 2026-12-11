import { mapBackendProductToProductItem, verifiedReviewAggregate, type BackendPublicProduct } from "./api-adapter";
import { DEFAULT_CATALOGUE_SORT } from "./catalogue-sort";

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
  return (product.category ?? "").toLowerCase() === category.toLowerCase();
}

function matchesAny(
  product: BackendPublicProduct,
  field: "goals" | "topics",
  values: string[],
): boolean {
  if (values.length === 0) return true;
  const productValues = (product[field] ?? []).map((v) => v.toLowerCase());
  return values.some((v) => productValues.includes(v.toLowerCase()));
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
  const goals = parseListParam(searchParams.get("goals"));
  const topics = parseListParam(searchParams.get("topics"));
  const sort = normalizeParam(searchParams.get("sort")) || DEFAULT_CATALOGUE_SORT;
  const page = boundedInt(searchParams.get("page"), 1, Number.MAX_SAFE_INTEGER);
  const limit = boundedInt(searchParams.get("limit"), CATALOGUE_PAGE_SIZE, 100);

  const filtered = backendProducts.filter((p) => {
    if (!matchesSearch(p, search)) return false;
    if (!matchesCategory(p, category)) return false;
    if (!matchesAny(p, "goals", goals)) return false;
    if (!matchesAny(p, "topics", topics)) return false;
    return true;
  });

  const sorted = sortProducts(filtered, sort);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const paginated = sorted.slice(start, start + limit);

  const items = paginated.map((p) => mapBackendProductToProductItem(p));

  return {
    items,
    total,
    catalogueTotal: backendProducts.length,
    hasVerifiedReviews: backendProducts.some((product) => Boolean(verifiedReviewAggregate(product))),
    page,
    totalPages,
    hasMore: page < totalPages,
  };
}

export type CataloguePage = ReturnType<typeof cataloguePage>;
