/**
 * Group Session Detail Page (EN) — /en/seance-de-groupe/[slug]
 * English detail pages use the same (French) slugs as live wenaya.com.
 * The 6 local editorial slugs are statically generated; LIVE program slugs
 * render on-demand from the backend active feed with matching SEO.
 * Resolution is editorial-first (deterministic), then live; unknown slugs
 * render proper 404 via notFound(). ISR revalidate 20s mirrors the Data-Cache.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Breadcrumbs from "@/components/Breadcrumbs";
import GroupSessionDetail from "@/components/seance-de-groupe/GroupSessionDetail";
import GroupSessionUnavailable from "@/components/seance-de-groupe/GroupSessionUnavailable";
import Footer from "@/components/Footer";
import {
  getAllGroupSessionSlugs,
  getCanonicalGroupSession,
  getRelatedGroupSessions,
  getGroupSessionLabels,
  getGroupSessionAlternateUrls,
} from "@/lib/group-sessions";
import {
  resolveDetailSession,
  getLiveGroupSessionAlternateUrls,
  getLiveRelatedSessions,
} from "@/lib/group-sessions-active";
import { SITE_URL, OG_DEFAULTS, TWITTER_DEFAULTS } from "@/lib/site-config";

export const revalidate = 20;

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllGroupSessionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const session = await resolveDetailSession(slug, "en");
  if (!session) return {};

  const url = `${SITE_URL}${session.path}`;
  const title = `${session.title} in Casablanca`;
  const languages = session.live
    ? getLiveGroupSessionAlternateUrls(session.slug)
    : (() => {
        const canonical = getCanonicalGroupSession(slug);
        return canonical ? getGroupSessionAlternateUrls(canonical) : {};
      })();

  return {
    title,
    description: session.description,
    alternates: { canonical: url, languages },
    openGraph: {
      ...OG_DEFAULTS,
      locale: "en_MA",
      title: `${title} | Wenaya`,
      description: session.description,
      url,
      images: [{ url: session.image, alt: session.title }],
    },
    twitter: {
      ...TWITTER_DEFAULTS,
      title: `${title} | Wenaya`,
      description: session.description,
      images: [session.image],
    },
  };
}

export default async function GroupSessionDetailEnPage({ params }: Props) {
  const { slug } = await params;
  const session = await resolveDetailSession(slug, "en");
  if (session === null) {
    const path = `/en/seance-de-groupe/${slug}`;
    return <GroupSessionUnavailable locale="en" retryHref={path} listingHref="/en/seance-de-groupe" />;
  }
  if (!session) notFound();

  const related = session.live
    ? await getLiveRelatedSessions(session.id, "en", 3)
    : getRelatedGroupSessions(session.id, "en", 3);
  const labels = getGroupSessionLabels("en");

  const pageUrl = `${SITE_URL}${session.path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: session.title,
      description: session.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: session.title,
      serviceType: session.typeLabel,
      description: session.description,
      image: session.image,
      url: pageUrl,
      provider: { "@type": "Organization", name: "Wenaya", url: SITE_URL },
      areaServed: { "@type": "City", name: "Casablanca" },
      availableLanguage: ["fr", "en"],
      ...(session.live?.price
        ? {
            offers: {
              "@type": "Offer",
              price: session.live.price,
              priceCurrency: "MAD",
            },
          }
        : {}),
      location: {
        "@type": "Place",
        name: "Wenaya Clinic",
        address: {
          "@type": "PostalAddress",
          streetAddress: "88 Rue De Jabal Azourki",
          addressLocality: "Casablanca",
          addressCountry: "MA",
        },
      },
    },
  ];

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen">
        {jsonLd.map((block, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
          />
        ))}
        <main>
          <Breadcrumbs labels={{ [slug]: session.title }} />
          <GroupSessionDetail
            session={session}
            related={related}
            labels={labels}
            listingHref="/en/seance-de-groupe"
            locale="en"
          />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
