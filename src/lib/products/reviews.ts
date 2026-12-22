/** Presentation model for a review returned by a future verified review feed.
 *  This is deliberately independent of the current product aggregate API. */
export type ProductReview = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  publishedAt?: string;
  verifiedPurchase?: boolean;
};

export type ReviewSort = "newest" | "oldest" | "highest" | "lowest";

export function reviewDistribution(reviews: readonly ProductReview[]) {
  return [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => review.rating === rating).length,
  }));
}

export function visibleProductReviews(
  reviews: readonly ProductReview[],
  search: string,
  rating: number | null,
  sort: ReviewSort,
) {
  const query = search.trim().toLocaleLowerCase();
  return reviews.filter((review) =>
    (rating === null || review.rating === rating) &&
    [review.title, review.body, review.author].some((value) => value.toLocaleLowerCase().includes(query)),
  ).sort((a, b) => {
    if (sort === "highest") return b.rating - a.rating;
    if (sort === "lowest") return a.rating - b.rating;
    const aTime = Date.parse(a.publishedAt ?? "") || 0;
    const bTime = Date.parse(b.publishedAt ?? "") || 0;
    return sort === "oldest" ? aTime - bTime : bTime - aTime;
  });
}
