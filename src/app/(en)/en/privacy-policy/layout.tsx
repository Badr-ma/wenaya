/**
 * Confidentialité Layout — provides SEO metadata for the /en/privacy-policy page.
 * Needed because the page is a client component and can't export Metadata.
 */
import type { Metadata } from "next";
import { SITE_URL, OG_DEFAULTS, TWITTER_DEFAULTS } from "@/lib/site-config";
import { languageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy — Wenaya" },
  description:
    "Wenaya Clinic Casablanca privacy policy: information about personal data, cookies and user rights.",
  alternates: {
    canonical: `${SITE_URL}/en/privacy-policy`,
    languages: languageAlternates("/privacy-policy"),
  },
  openGraph: {
    ...OG_DEFAULTS,
    locale: "en_MA",
    title: "Privacy Policy — Wenaya",
    description:
      "Information about personal data, cookies and user rights at Wenaya.",
    url: `${SITE_URL}/en/privacy-policy`,
  },
  twitter: {
    ...TWITTER_DEFAULTS,
    title: "Privacy Policy — Wenaya",
    description:
      "Information about personal data, cookies and user rights at Wenaya.",
  },
};

export default function ConfidentialiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
