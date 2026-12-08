import type { Metadata } from "next";
import { connection } from "next/server";
import { SITE_URL, OG_DEFAULTS, TWITTER_DEFAULTS } from "@/lib/site-config";
import { languageAlternates } from "@/lib/hreflang";

/** Homepage SEO metadata — title, description, canonical, Open Graph, Twitter */
export const metadata: Metadata = {
  title: "Wenaya — Santé Intégrée & Bien-être | Casablanca, Maroc",
  description:
    "Wenaya est la première plateforme de santé intégrée au Maroc. Kinésithérapie, psychologie clinique, nutrition et bien-être corporate — depuis Casablanca. Notée 4,7/5 sur Google Maps.",
  alternates: {
    canonical: SITE_URL,
    languages: languageAlternates("/"),
  },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Wenaya — Santé Intégrée & Bien-être | Casablanca, Maroc",
    description:
      "Wenaya est la première plateforme de santé intégrée au Maroc. Kinésithérapie, psychologie clinique, nutrition et bien-être corporate — depuis Casablanca.",
    url: SITE_URL,
  },
  twitter: {
    ...TWITTER_DEFAULTS,
    title: "Wenaya — Santé Intégrée & Bien-être | Casablanca, Maroc",
    description:
      "Wenaya est la première plateforme de santé intégrée au Maroc. Kinésithérapie, psychologie clinique, nutrition et bien-être corporate — depuis Casablanca.",
  },
};

import dynamic from "next/dynamic";
import HeroSection from "@/components/HeroSection";
import SectionBreak from "@/components/SectionBreak";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { getArticlesPage, blogApiErrorLabel } from "@/lib/blog-articles-api";
import { toFeedPost } from "@/lib/blog-mappers";
import { getHomepagePublished } from "@/lib/homepage";
import { getHomepageSpecialists } from "@/lib/professionals";
import { shouldPropagateApiFailure } from "@/lib/api/retry";
import HomepageRenderer from "@/components/homepage/HomepageRenderer";
import { getQuickAccessImages } from "@/lib/practice-images";
import { getGmbClubReviews } from "@/lib/gmb-club-reviews";
import { getClinicStats } from "@/lib/clinic-stats-api";
import { getActiveGroupSessionsResult } from "@/lib/group-sessions-active";
import type { GroupSession } from "@/lib/group-sessions";
import type { HomepageConfig } from "@/lib/homepage-types";

/** Homepage WebPage schema — ties the homepage to the Organization and WebSite entities from the root layout */
const homepageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: SITE_URL,
  name: "Wenaya — Santé Intégrée & Bien-être | Casablanca, Maroc",
  description:
    "Wenaya est la première plateforme de santé intégrée au Maroc. Kinésithérapie, psychologie clinique, nutrition et bien-être corporate — depuis Casablanca.",
  inLanguage: "fr-MA",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

const HowItWorks = dynamic(() => import("@/components/HowItWorks"), { ssr: true });
const Biomarkers = dynamic(() => import("@/components/Biomarkers"), { ssr: true });
const QuickAccessSection = dynamic(() => import("@/components/QuickAccessSection"), { ssr: true });
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"), { ssr: true });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: true });
const BlogSection = dynamic(() => import("@/components/blog/BlogSection"), { ssr: true });
const ExpertiseSection = dynamic(() => import("@/components/about/ExpertiseSection"), { ssr: true });
const CoursAteliers = dynamic(() => import("@/components/CoursAteliers"), { ssr: true });

async function getHomeConfig(): Promise<HomepageConfig | null> {
  try {
    return await getHomepagePublished();
  } catch {
    return null;
  }
}

export default async function Home() {
  // Runtime API configuration may be unavailable while the Docker image builds.
  await connection();
  const published = await getHomeConfig();
  const experts = await getHomepageSpecialists();
  const quickAccessImages = await getQuickAccessImages("fr");
  const reviews = await getGmbClubReviews();
  const clinicStats = await getClinicStats();
  let groupSessions: GroupSession[] = [];
  let groupSessionsLoadError = false;
  try {
    const result = await getActiveGroupSessionsResult("fr");
    groupSessions = result.sessions;
    groupSessionsLoadError = result.loadError;
  } catch {
    console.warn("[homepage] group sessions temporarily unavailable");
    groupSessionsLoadError = true;
  }

  if (published && published.sections.length > 0) {
    return (
      <ErrorBoundary>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
        />
        <HomepageRenderer
          config={published}
          experts={experts}
          quickAccessImages={quickAccessImages}
          reviews={reviews}
          reviewCount={clinicStats?.reviewCount}
          rating={clinicStats?.rating}
          groupSessions={groupSessions}
          groupSessionsLoadError={groupSessionsLoadError}
        />
      </ErrorBoundary>
    );
  }

  let posts: ReturnType<typeof toFeedPost>[] = [];
  let blogLoadError = false;
  try {
    const { articles } = await getArticlesPage(1);
    posts = articles.slice(0, 3).map(toFeedPost);
  } catch (error) {
    console.error(`[blog] homepage feed fetch failed: ${blogApiErrorLabel(error)}`);
    if (shouldPropagateApiFailure()) throw error;
    blogLoadError = true;
    posts = [];
  }

  return (
    <ErrorBoundary>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageJsonLd) }}
      />
      <div className="flex flex-col min-h-screen">
        <main>
          <div data-section-bg="dark"><HeroSection /></div>
          <SectionBreak />
          <div data-section-bg="light"><HowItWorks /></div>
          <div data-section-bg="light"><Biomarkers /></div>
          <div data-section-bg="light"><QuickAccessSection images={quickAccessImages} /></div>
          <div data-section-bg="light"><ExpertiseSection specialists={experts} /></div>
          <CoursAteliers initialSessions={groupSessions} initialLoadError={groupSessionsLoadError} />
          <div data-section-bg="light"><TestimonialsSection reviews={reviews} reviewCount={clinicStats?.reviewCount} rating={clinicStats?.rating} /></div>
          <div data-section-bg="light"><BlogSection posts={posts} initialLoadError={blogLoadError} /></div>
        </main>
        <div data-section-bg="dark"><Footer /></div>
      </div>
    </ErrorBoundary>
  );
}
