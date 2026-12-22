/**
 * ProductRating — shared dot-based rating component used in product cards and detail pages.
 * Renders 5 SVG circles (full, half, empty) to represent a numeric rating.
 */
"use client";

import { useId } from "react";

export const RATING_STAR_PATH = "M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55-4.76-4.64 6.58-.96L12 2.5Z";

export default function ProductRating({
  rating,
  size = "sm",
  variant = "dots",
}: {
  rating: number;
  size?: "sm" | "md" | "lg";
  variant?: "dots" | "stars";
}): React.JSX.Element {
  const id = useId();
  const cls = size === "lg" ? "size-6" : size === "md" ? "size-3" : "size-2.5";
  if (variant === "stars") {
    return (
      <span aria-hidden="true" className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((position) => (
          <svg key={position} className={size === "lg" ? "size-5" : "size-4"} viewBox="0 0 24 24">
            <path d={RATING_STAR_PATH} className="fill-none stroke-bronze" strokeWidth="1.5" />
            <clipPath id={`${id}-star-${position}`}>
              <rect width={24 * Math.max(0, Math.min(1, rating - position + 1))} height="24" />
            </clipPath>
            <path d={RATING_STAR_PATH} className="fill-bronze" clipPath={`url(#${id}-star-${position})`} />
          </svg>
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`inline-flex items-center ${size === "lg" ? "gap-1.5" : "gap-[2px]"}`}>
      {[1, 2, 3, 4, 5].map((dot) => {
        const remainder = rating - (dot - 1);
        let fill: "full" | "half" | "empty" = "empty";
        if (remainder >= 1) fill = "full";
        else if (remainder > 0) fill = "half";
        return (
          <svg key={dot} className={cls} viewBox="0 0 10 10">
            {fill === "full" && <circle cx="5" cy="5" r="4" fill="#FEBB58" />}
            {fill === "half" && (
              <>
                <circle cx="5" cy="5" r="4" fill="#D4C9B8" />
                <clipPath id={`${id}-dot-${dot}`}>
                  <rect x="0" y="0" width="5" height="10" />
                </clipPath>
                <circle
                  cx="5"
                  cy="5"
                  r="4"
                  fill="#FEBB58"
                  clipPath={`url(#${id}-dot-${dot})`}
                />
              </>
            )}
            {fill === "empty" && <circle cx="5" cy="5" r="4" fill={size === "lg" ? "none" : "#D4C9B8"} stroke={size === "lg" ? "#B88A5A" : undefined} strokeWidth="0.6" />}
          </svg>
        );
      })}
    </span>
  );
}
