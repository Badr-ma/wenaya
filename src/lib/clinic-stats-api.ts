/** Live Google review stats for the clinic trust strip. */
export interface ClinicStats {
  rating: number;
  reviewCount: number;
}

const REVALIDATE_SECONDS = 3600;
const GMB_CLUB_SUMMARY_URL = "https://app.gmb-club.com/api/v2/reviews/summary";

function toClinicStats(payload: unknown): ClinicStats {
  if (!payload || typeof payload !== "object") throw new Error("Invalid clinic stats payload");
  const data = payload as Record<string, unknown>;
  const rating = Number(data.average_rating ?? data.rating);
  const reviewCount = Number(data.total_reviews ?? data.reviewCount);

  if (!Number.isFinite(rating) || rating < 0 || rating > 5) throw new Error("Invalid clinic rating");
  if (!Number.isSafeInteger(reviewCount) || reviewCount < 0) throw new Error("Invalid clinic review count");

  return { rating: Math.round(rating * 10) / 10, reviewCount };
}

export async function getClinicStats(): Promise<ClinicStats | null> {
  const apiKey = process.env.GMB_CLUB_API_KEY?.trim();
  if (apiKey) {
    try {
      const response = await fetch(GMB_CLUB_SUMMARY_URL, {
        headers: { Accept: "application/json", "X-API-Key": apiKey },
        next: { revalidate: REVALIDATE_SECONDS },
      });
      if (!response.ok) throw new Error(`GMB Club review summary returned ${response.status}`);
      return toClinicStats(await response.json());
    } catch (error) {
      console.error("[clinic-stats] Unable to load GMB Club summary; trying configured stats endpoint.", error);
    }
  }

  const endpoint = process.env.CLINIC_STATS_API_URL?.trim();
  if (!endpoint) return null;

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) throw new Error(`Clinic stats API returned ${response.status}`);

    return toClinicStats(await response.json());
  } catch (error) {
    console.error("[clinic-stats] Unable to load live stats.", error);
    return null;
  }
}
