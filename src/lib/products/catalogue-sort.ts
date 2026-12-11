export const DEFAULT_CATALOGUE_SORT = "newest";

export function catalogueSortOptions(hasVerifiedReviews: boolean) {
  return hasVerifiedReviews ? [DEFAULT_CATALOGUE_SORT, "bestRated", "mostPopular"] : [DEFAULT_CATALOGUE_SORT];
}
