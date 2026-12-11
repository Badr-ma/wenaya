import type { Product } from "@/types/product";

export function selectProductRecommendations(product: Product, catalogue: Product[]) {
  const seen = new Set([product.id]);
  const slugs = new Set([product.slug]);
  const relatedProducts: Product[] = [];
  const brandProducts: Product[] = [];

  for (const candidate of catalogue) {
    if (seen.has(candidate.id) || slugs.has(candidate.slug)) continue;
    if (candidate.category === product.category && relatedProducts.length < 4) {
      relatedProducts.push(candidate);
      seen.add(candidate.id);
      slugs.add(candidate.slug);
    }
  }
  if (product.brand) {
    for (const candidate of catalogue) {
      if (brandProducts.length >= 6) break;
      if (candidate.brand !== product.brand || seen.has(candidate.id) || slugs.has(candidate.slug)) continue;
      brandProducts.push(candidate);
      seen.add(candidate.id);
      slugs.add(candidate.slug);
    }
  }
  return { relatedProducts, brandProducts };
}
