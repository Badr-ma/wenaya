export const DEFAULT_CATALOGUE_SORT = "newest";

export function catalogueSortOptions(hasVerifiedReviews: boolean, hasComparablePrices = false) {
  return [
    DEFAULT_CATALOGUE_SORT,
    ...(hasComparablePrices ? ["priceLow", "priceHigh"] : []),
    ...(hasVerifiedReviews ? ["bestRated", "mostPopular"] : []),
  ];
}
