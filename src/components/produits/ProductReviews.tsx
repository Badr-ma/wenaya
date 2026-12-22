"use client";

import { useId, useState } from "react";
import ShopDialog from "@/components/shop/ShopDialog";
import { useLocale } from "@/contexts/LanguageContext";
import { reviewDistribution, visibleProductReviews, type ProductReview, type ReviewSort } from "@/lib/products/reviews";
import ProductRating, { RATING_STAR_PATH } from "./ProductRating";

const STARS = [1, 2, 3, 4, 5];
const EMPTY_REVIEWS: readonly ProductReview[] = [];
const SORTS: ReviewSort[] = ["newest", "oldest", "highest", "lowest"];

export default function ProductReviews({ rating, reviewCount, reviews }: {
  rating?: number;
  reviewCount?: number;
  reviews?: readonly ProductReview[];
}) {
  const { t, locale } = useLocale();
  const id = useId();
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [sort, setSort] = useState<ReviewSort>("newest");
  const [formOpen, setFormOpen] = useState(false);
  const [draftRating, setDraftRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const list = reviews ?? EMPTY_REVIEWS;
  const hasAggregate = rating != null && reviewCount != null && reviewCount > 0;
  const aggregateRating = hasAggregate ? rating : list.length ? list.reduce((sum, review) => sum + review.rating, 0) / list.length : undefined;
  const aggregateCount = hasAggregate || reviewCount === 0 ? reviewCount : reviews?.length;
  const hasCompleteDistribution = reviews !== undefined && (!hasAggregate || list.length === reviewCount);
  const distribution = reviewDistribution(list);
  const visible = visibleProductReviews(list, search, ratingFilter, sort);
  const key = "produits.reviewSection.";
  const number = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const empty = list.length === 0;
  const hasReviews = (aggregateCount ?? 0) > 0;

  function ratingLabel(value: number) {
    return `${value} ${t(key + (value === 1 ? "star" : "stars"))}`;
  }

  return (
    <section id="product-reviews" aria-labelledby={`${id}-heading`} className="mb-5 scroll-mt-28 border-t border-deep-navy/10 py-5 sm:py-6">
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <div className="min-w-0">
          <h2 id={`${id}-heading`} className="flex flex-wrap items-baseline gap-x-2 font-heading text-xl font-medium tracking-tight text-deep-navy sm:text-[1.35rem]">
            {t(key + "heading")}
            <span className="font-sans text-xs font-medium tracking-normal text-graphite">({aggregateCount ?? "—"})</span>
          </h2>
          {!hasReviews && <p className="mt-1 text-sm text-graphite">{t(key + "emptyHeading")}</p>}
        </div>
        <button type="button" aria-haspopup="dialog" aria-expanded={formOpen} onClick={() => setFormOpen(true)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-bronze px-4 text-sm font-semibold text-deep-navy transition-colors hover:bg-deep-navy hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wenaya-teal motion-reduce:transition-none sm:px-5">
          {t("produits.writeReview")} <span aria-hidden="true">↗</span>
        </button>
      </div>

      {hasReviews && (
      <div className="mt-4 grid gap-5 border-y border-deep-navy/10 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center md:gap-8">
        <div className="flex flex-col items-start gap-1 md:border-r md:border-deep-navy/10">
          <p className="text-sm font-medium text-graphite">{t(key + "overall")}</p>
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-medium tracking-tight text-deep-navy">{aggregateRating !== undefined ? number.format(aggregateRating) : "—"}</span>
            <span className="text-sm text-graphite">/ 5</span>
          </div>
          <ProductRating rating={aggregateRating ?? 0} variant="stars" size="lg" />
          <p className="text-sm text-graphite">{aggregateCount ? `${aggregateCount} ${t("produits.reviews")}` : t(key + "notRated")}</p>
        </div>
        <div className="space-y-1" aria-label={t(key + "distribution")}>
          {distribution.map(({ rating: value, count }) => {
            const available = hasCompleteDistribution && list.length > 0;
            const percentage = available ? Math.round(100 * count / list.length) : null;
            return (
              <div key={value} className="grid grid-cols-[2.5rem_minmax(0,1fr)_3rem] items-center gap-3 text-sm">
                <span className="inline-flex items-center gap-1.5 tabular-nums text-deep-navy" aria-label={ratingLabel(value)}>{value} <svg aria-hidden="true" className="size-3 fill-bronze" viewBox="0 0 24 24"><path d={RATING_STAR_PATH} /></svg></span>
                <div className="h-1.5 overflow-hidden rounded-full bg-deep-navy/10" aria-hidden="true">
                  {percentage !== null && <div className="h-full rounded-full bg-bronze" style={{ width: `${percentage}%` }} />}
                </div>
                <span className="text-right tabular-nums text-graphite">{percentage === null ? "—" : `${percentage}%`}</span>
              </div>
            );
          })}
          {!hasCompleteDistribution && <p className="pt-1 text-xs text-graphite">{t(key + (aggregateCount === 0 ? "noDistribution" : "distributionUnavailable"))}</p>}
        </div>
      </div>
      )}

      {formOpen && (
        <ShopDialog compact titleId={`${id}-form-heading`} onClose={() => { setFormOpen(false); setHoverRating(0); setDraftRating(0); }}>
          {(close) => (
        <form id={`${id}-form`} aria-labelledby={`${id}-form-heading`} onSubmit={(event) => event.preventDefault()} className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 id={`${id}-form-heading`} className="font-heading text-lg font-semibold text-deep-navy">{t("produits.writeReview")}</h3>
            <button type="button" onClick={close} aria-label={t(key + "close")} className="grid size-11 place-items-center rounded-full text-2xl text-deep-navy hover:bg-warm-sand focus-visible:outline-2 focus-visible:outline-wenaya-teal">×</button>
          </div>
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-semibold text-deep-navy">{t(key + "yourRating")}</legend>
            <div className="flex flex-wrap items-center gap-1" onMouseLeave={() => setHoverRating(0)}>
              {STARS.map((value) => (
                <label key={value} onMouseEnter={() => setHoverRating(value)} className="relative grid size-10 cursor-pointer place-items-center rounded-lg focus-within:outline-2 focus-within:outline-wenaya-teal hover:bg-warm-sand">
                  <input type="radio" name={`${id}-rating`} value={value} checked={draftRating === value} onChange={() => setDraftRating(value)} className="sr-only" />
                  <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-6 stroke-bronze motion-safe:transition-colors ${(hoverRating || draftRating) >= value ? "fill-bronze" : "fill-none"}`} strokeWidth="1.5"><path d={RATING_STAR_PATH} /></svg>
                  <span className="sr-only">{ratingLabel(value)}</span>
                </label>
              ))}
              {draftRating > 0 && <span className="ml-2 text-xs text-graphite" aria-live="polite">{ratingLabel(draftRating)}</span>}
            </div>
          </fieldset>
          <label className="mt-4 block text-sm font-semibold text-deep-navy">
            {t(key + "title")}
            <input name="title" type="text" maxLength={120} required className="mt-2 min-h-12 w-full rounded-lg border border-deep-navy/15 bg-warm-sand/50 px-3 text-sm font-normal focus:outline-2 focus:outline-wenaya-teal" />
          </label>
          <label className="mt-4 block text-sm font-semibold text-deep-navy">
            {t(key + "feedback")}
            <textarea name="feedback" rows={4} maxLength={2000} required className="mt-2 w-full resize-y rounded-lg border border-deep-navy/15 bg-warm-sand/50 px-3 py-3 text-sm font-normal focus:outline-2 focus:outline-wenaya-teal" />
          </label>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="max-w-xl text-sm text-graphite">{t(key + "submissionUnavailable")}</p>
            <button type="submit" disabled className="min-h-11 cursor-not-allowed rounded-full bg-deep-navy px-5 text-sm font-semibold text-ivory opacity-45">{t(key + "submit")}</button>
          </div>
        </form>
          )}
        </ShopDialog>
      )}

      {!empty && (
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-deep-navy/10 py-2">
        <label className="flex min-w-36 flex-1 items-center gap-2 text-graphite">
          <span aria-hidden="true">⌕</span>
          <input type="search" aria-label={t(key + "search")} placeholder={t(key + "search")} value={search} onChange={(event) => setSearch(event.target.value)} disabled={empty}
            className="min-h-11 w-full min-w-0 rounded bg-transparent text-sm text-deep-navy outline-none focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-55" />
        </label>
        <select aria-label={t(key + "filter")} value={ratingFilter ?? ""} onChange={(event) => setRatingFilter(event.target.value ? Number(event.target.value) : null)} disabled={empty}
          className="min-h-11 rounded bg-transparent px-2 text-sm text-deep-navy focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-55">
          <option value="">{t(key + "allRatings")}</option>
          {[...STARS].reverse().map((value) => <option key={value} value={value}>{ratingLabel(value)}</option>)}
        </select>
        <select aria-label={t(key + "sort")} value={sort} onChange={(event) => setSort(event.target.value as ReviewSort)} disabled={empty}
          className="min-h-11 rounded bg-transparent px-2 text-sm text-deep-navy focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-55">
          {SORTS.map((value) => <option key={value} value={value}>{t(key + value)}</option>)}
        </select>
      </div>
      )}

      {empty ? (hasReviews ? <p className="py-3 text-sm text-graphite">{t(key + "listUnavailable")}</p> : null) : visible.length === 0 ? (
        <p role="status" className="py-5 text-center text-sm text-graphite">{t(key + "noMatches")}</p>
      ) : (
        <div className="divide-y divide-deep-navy/10">
          {visible.map((review) => (
            <article key={review.id} className="py-4 sm:py-5">
              <div className="mb-3 flex items-center gap-3">
                <ProductRating rating={review.rating} variant="stars" size="md" />
                <span className="text-xs font-semibold text-graphite">{ratingLabel(review.rating)}</span>
              </div>
              <h3 className="font-heading text-lg font-semibold text-deep-navy">{review.title}</h3>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-graphite">{review.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-graphite">
                <span className="font-semibold text-deep-navy">{review.author}</span>
                {review.verifiedPurchase === true && <span className="rounded-full border border-bronze/30 px-2.5 py-1 text-deep-navy">✓ {t(key + "verifiedPurchase")}</span>}
                {review.publishedAt && Number.isFinite(Date.parse(review.publishedAt)) && <time dateTime={review.publishedAt}>{new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(review.publishedAt))}</time>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
