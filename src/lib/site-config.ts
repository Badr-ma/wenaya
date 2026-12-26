/**
 * Single source of truth for the site's canonical domain and brand identity.
 * Used by metadata (canonical, Open Graph, Twitter), robots.txt, sitemap.xml,
 * and structured data so every absolute URL resolves consistently.
 * Override with NEXT_PUBLIC_SITE_URL in the environment.
 */
import type { Metadata } from "next";
import { isIndexingEnabled } from "./indexing-policy";

const configuredUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://wenaya.com").replace(/\/+$/, "");

// The public www host redirects permanently to the apex domain.
export const SITE_URL = configuredUrl === "https://www.wenaya.com" ? "https://wenaya.com" : configuredUrl;

export const SITE_NAME = "Wenaya";
/** Development API deployments stay noindex even when canonicals use the production domain. */
export const INDEXING_ENABLED = isIndexingEnabled(process.env);

/** Base Open Graph fields shared by every page — spread first, then override per page. */
export const OG_DEFAULTS: NonNullable<Metadata["openGraph"]> = {
  siteName: SITE_NAME,
  locale: "fr_MA",
  type: "website",
  images: ["/og-image.png"],
};

/** Base Twitter card fields shared by every page — spread first, then override per page. */
export const TWITTER_DEFAULTS: NonNullable<Metadata["twitter"]> = {
  card: "summary_large_image",
  images: ["/og-image.png"],
};
