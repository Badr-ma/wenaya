/**
 * Confidentialité Layout — provides SEO metadata for the /privacy-policy page.
 * Needed because the page is a client component and can't export Metadata.
 */
import type { Metadata } from "next";
import { SITE_URL, OG_DEFAULTS, TWITTER_DEFAULTS } from "@/lib/site-config";
import { languageAlternates } from "@/lib/hreflang";

export const metadata: Metadata = {
  title: { absolute: "Politique de Confidentialité — Wenaya" },
  description:
    "Politique de confidentialité de Wenaya Clinic Casablanca : informations sur les données personnelles, les cookies et les droits des utilisateurs.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
    languages: languageAlternates("/privacy-policy"),
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Politique de Confidentialité — Wenaya",
    description:
      "Informations sur les données personnelles, les cookies et les droits des utilisateurs chez Wenaya.",
    url: `${SITE_URL}/privacy-policy`,
  },
  twitter: {
    ...TWITTER_DEFAULTS,
    title: "Politique de Confidentialité — Wenaya",
    description:
      "Informations sur les données personnelles, les cookies et les droits des utilisateurs chez Wenaya.",
  },
};

export default function ConfidentialiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
