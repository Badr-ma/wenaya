/**
 * Testimonials Section — stats bar (patients, satisfaction, disciplines, experience)
 * combined with a testimonials carousel. Stats animate on scroll, testimonials auto-rotate.
 * Features: GSAP animations, auto-play carousel with progress indicator dots.
 */
"use client";

import { useRef, useEffect, useCallback, type ReactNode } from "react";
import { gsap } from "gsap";
import { useLocale } from "@/contexts/LanguageContext";
import { useIntersectionDeferred } from "@/hooks/useDeferredSetup";
import type { GmbClubReview } from "@/lib/gmb-club-reviews";

type TestimonialItem = {
  type: "testimonial";
  quote: string;
  name: string;
  rating: number;
};

type AwardItem = {
  type: "award";
  title: string;
  subtitle: string;
};

type GridItem = TestimonialItem | AwardItem;

function TestimonialCard({ item }: { item: TestimonialItem }): React.JSX.Element {
  return (
    <div
      className="flex h-[270px] min-w-0 flex-col rounded-[22px] border border-[rgba(184,138,90,0.1)] bg-white p-6 sm:h-[280px] sm:p-8 lg:h-[300px] lg:p-10 transition-all duration-500 hover:border-[rgba(184,138,90,0.25)] hover:shadow-md hover:-translate-y-0.5"
    >
      <div className="mb-3 text-[#B88A5A] text-2xl leading-none tracking-[0.12em]" aria-label={`${item.rating} out of 5 stars`}>
        {"★".repeat(Math.round(item.rating))}
      </div>
      <p className="line-clamp-5 text-[#0B1220] text-[14px] lg:text-[15px] leading-relaxed break-words">
        “{item.quote}”
      </p>
      <p className="mt-auto pt-4 text-[#0B1220] text-[14px] lg:text-[15px] font-semibold break-words">{item.name}</p>
    </div>
  );
}

function AwardCard({ item }: { item: AwardItem }): React.JSX.Element {
  return (
    <div
      className="min-h-[140px] min-w-0 rounded-[22px] bg-[#ECE7DD] flex flex-col items-center justify-center p-6 sm:p-8 lg:h-[180px] lg:min-h-0 lg:p-6 transition-all duration-400 group"
    >
      <span className="text-[#0B1220] font-heading font-bold text-2xl sm:text-[30px] text-center leading-tight transition-all duration-300 group-hover:text-[#B88A5A]">
        {item.title}
      </span>
      <span className="text-[#2B2F36] text-[14px] lg:text-[15px] text-center mt-2 max-w-[30ch] leading-relaxed transition-all duration-300 group-hover:text-[#2B2F36]/80 lg:line-clamp-3">
        {item.subtitle}
      </span>
    </div>
  );
}

function GridCell({ children, className }: { children: ReactNode; className?: string }): React.JSX.Element {
  return <div className={`flex-1 min-w-0 flex flex-col gap-6 ${className ?? ""}`}>{children}</div>;
}

export default function TestimonialsSection({ reviews = [], reviewCount, rating }: { reviews?: GmbClubReview[]; reviewCount?: number; rating?: number }): React.JSX.Element | null {
  const { t, tRaw, locale } = useLocale();
  const fallbackReviews = tRaw<GmbClubReview[]>("testimonialsSection.fallbackReviews") ?? [];
  const fallbackReviewCount = tRaw<number>("testimonialsSection.fallbackReviewCount") ?? 148;
  const { elRef: sectionRef, ready } = useIntersectionDeferred();
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const sourceReviews = reviews.length > 0 ? reviews : fallbackReviews;
  const displayedReviews = sourceReviews.slice(0, 4).map((review) => ({
        type: "testimonial" as const,
        quote: review.quote,
        name: review.name,
        rating: review.rating,
      }));
  const reviewCountLabel = `+${new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(reviewCount ?? fallbackReviewCount)}`;
  const formattedRating = rating == null
    ? null
    : new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(rating);
  const columns: GridItem[][] = [
    [displayedReviews[0], { type: "award", title: t("testimonialsSection.award1.stat"), subtitle: formattedRating ? `${t("testimonialsSection.award1.label")} · ${formattedRating} ★ Google Maps` : t("testimonialsSection.award1.label") }].filter(Boolean) as GridItem[],
    [{ type: "award", title: reviewCountLabel, subtitle: t("testimonialsSection.award2.label") }, displayedReviews[1]].filter(Boolean) as GridItem[],
    [displayedReviews[2], { type: "award", title: t("testimonialsSection.award3.stat"), subtitle: t("testimonialsSection.award3.label") }],
    [{ type: "award", title: t("testimonialsSection.award4.stat"), subtitle: t("testimonialsSection.award4.label") }, displayedReviews[3]].filter(Boolean) as GridItem[],
  ];
  const items = columns.flat();

  useEffect(() => {
    if (!ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      gsap.fromTo(
        [headingRef.current, ...cards],
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" } }
      );
    }, el);

    return () => ctx.revert();
  }, [ready, sectionRef]);

  const setRef = useCallback((i: number) => (el: HTMLDivElement | null) => { cardsRef.current[i] = el; }, []);

  if (sourceReviews.length === 0 && reviewCount == null && rating == null) return null;

  return (
    <section ref={sectionRef} className="bg-[#F2EFE9] noise accent-top relative py-12 sm:py-24 px-6" id="avis-google">
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="flex flex-col items-center text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-5 inline-flex items-center gap-2">
            <div className="h-px w-4 bg-[#B88A5A]/40" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B88A5A]">
              {t("testimonialsSection.eyebrow")}
            </span>
            <div className="h-px w-4 bg-[#B88A5A]/40" />
          </div>
          <h2 className="heading-serif text-[34px] sm:text-[44px] lg:text-[56px] leading-[1.04] text-[#0B1220]">
            {t("testimonialsSection.heading1")} {" "}
            <span style={{
              background: "linear-gradient(135deg, #B88A5A 0%, #C99B68 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              {t("testimonialsSection.heading2")}
            </span>
          </h2>
          <p className="text-[#2B2F36]/70 text-[13px] sm:text-[14px] mt-4 max-w-lg leading-relaxed">
            {t("testimonialsSection.sub")}
          </p>
        </div>

        <div className="hidden xl:flex w-full gap-6 items-start">
          {columns.map((column, columnIndex) => (
            <GridCell key={columnIndex} className={columnIndex === 1 || columnIndex === 3 ? "mt-10" : undefined}>
              {column.map((item, itemIndex) => {
                const index = columns.slice(0, columnIndex).reduce((total, prior) => total + prior.length, 0) + itemIndex;
                return <div key={`${item.type}-${index}`} ref={setRef(index)}>
                  {item.type === "testimonial" ? <TestimonialCard item={item} /> : <AwardCard item={item} />}
                </div>;
              })}
            </GridCell>
          ))}
        </div>

        <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div key={i} ref={setRef(i)}>
              {item.type === "testimonial" ? <TestimonialCard item={item} /> : <AwardCard item={item} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
