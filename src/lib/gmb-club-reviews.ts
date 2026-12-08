export interface GmbClubReview {
  quote: string;
  name: string;
  rating: number;
}

interface GmbClubReviewsPayload {
  reviews?: unknown;
}

type RawReview = {
  text?: unknown;
  rating?: unknown;
  customer_name?: unknown;
  author_name?: unknown;
};

const REVIEWS_URL = "https://app.gmb-club.com/api/v2/reviews";

/** Loads the latest public reviews server-side; unavailable data stays empty. */
export async function getGmbClubReviews(): Promise<GmbClubReview[]> {
  const apiKey = process.env.GMB_CLUB_API_KEY?.trim();
  if (!apiKey) return [];

  const url = new URL(REVIEWS_URL);
  url.searchParams.set("min_stars", "4");
  url.searchParams.set("limit", "100");
  url.searchParams.set("sort_by", "date_desc");

  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json", "X-API-Key": apiKey },
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`GMB Club reviews returned HTTP ${response.status}`);

    const payload = (await response.json()) as GmbClubReviewsPayload;
    if (!Array.isArray(payload.reviews)) throw new Error("GMB Club returned an invalid reviews list");

    return payload.reviews.flatMap((value): GmbClubReview[] => {
      if (!value || typeof value !== "object") return [];
      const review = value as RawReview;
      const quote = typeof review.text === "string" ? review.text.trim() : "";
      const rawName = review.customer_name ?? review.author_name;
      const name = typeof rawName === "string" ? rawName.trim() : "";
      const rating = Number(review.rating);
      if (!quote || !name || !Number.isFinite(rating) || rating < 4 || rating > 5) return [];
      return [{ quote, name, rating }];
    });
  } catch (error) {
    console.error("[gmb-club-reviews] Unable to load reviews.", error);
    return [];
  }
}
