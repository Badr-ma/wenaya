export interface ClinicMetric { value: string; label: string; }
export interface ClinicReviewStats { rating: number; reviewCount: number; }

export const clinicMetrics = (locale: 'fr' | 'en', stats: ClinicReviewStats | null): ClinicMetric[] => {
  // Keep the clinic trust strip populated if GMB Club is temporarily unavailable.
  // Live GMB values always take precedence over these last-known display fallbacks.
  const currentStats = stats ?? { rating: 4.7, reviewCount: 148 };
  const rating = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(currentStats.rating);
  const reviewCount = new Intl.NumberFormat(locale === 'fr' ? 'fr-FR' : 'en-US').format(currentStats.reviewCount);

  return locale === 'fr'
    ? [{ value: `${rating} ★`, label: 'avis Google Maps' }, { value: `+${reviewCount}`, label: 'avis Google' }]
    : [{ value: `${rating} ★`, label: 'Google Maps reviews' }, { value: `+${reviewCount}`, label: 'Google reviews' }];
};
