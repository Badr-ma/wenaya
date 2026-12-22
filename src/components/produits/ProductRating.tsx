/**
 * ProductRating — shared dot-based rating component used in product cards and detail pages.
 * Renders 5 SVG circles (full, half, empty) to represent a numeric rating.
 */
"use client";

import { useId } from "react";

export default function ProductRating({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}): React.JSX.Element {
  const id = useId();
  const cls = size === "md" ? "size-3" : "size-2.5";
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-[2px]">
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
            {fill === "empty" && <circle cx="5" cy="5" r="4" fill="#D4C9B8" />}
          </svg>
        );
      })}
    </span>
  );
}
