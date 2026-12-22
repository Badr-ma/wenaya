import LegalFooter from "@/components/legal/LegalFooter";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SpecialistDetail from "@/components/specialistes/SpecialistDetail";
import { getLiveSpecialists } from "@/lib/professionals";
import { getLiveProfessionalBySlug, getSpecialistPractices } from "@/lib/professionals-detail";
import { SITE_URL, OG_DEFAULTS } from "@/lib/site-config";
import { languageAlternates } from "@/lib/hreflang";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ company?: string | string[] }>;
}

/** Live API slugs only (see the FR mirror for the rationale). */
export async function generateStaticParams() {
  const specialists = await getLiveSpecialists();
  return specialists.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { company } = await searchParams;
  const specialist = await getLiveProfessionalBySlug(slug, "en", company);
  if (!specialist) return {};

  const role = specialist.roleEn ?? specialist.role;
  const description = [
    `${specialist.name}, ${role} in Casablanca.`,
    ...(specialist.yearsExperience > 0 ? [`${specialist.yearsExperience} years of experience.`] : []),
    ...(specialist.specialtyTags.length > 0 ? [`${specialist.specialtyTags.slice(0, 3).join(", ")}.`] : []),
    ...(specialist.rating > 0 ? [`Rating ${specialist.rating}/5 (${specialist.reviewCount} reviews).`] : []),
  ].join(" ");

  return {
    title: `${specialist.name} — ${role} — Casablanca`,
    description,
    keywords: [specialist.name, role, specialist.specialty, "Casablanca", "Wenaya", ...specialist.specialtyTags],
    alternates: { canonical: `${SITE_URL}/en/professional/${slug}`, languages: languageAlternates(`/professional/${slug}`) },
    openGraph: {
      ...OG_DEFAULTS,
      locale: "en_MA",
      title: `${specialist.name} — ${role}`,
      description,
      url: `${SITE_URL}/en/professional/${slug}`,
      type: "profile",
      images: [{ url: specialist.image, width: 400, height: 400, alt: specialist.name }],
    },
    twitter: {
      card: "summary",
      title: `${specialist.name} — ${role}`,
      description,
      images: [specialist.image],
    },
  };
}

export default async function EnglishSpecialistPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { company } = await searchParams;
  const specialist = await getLiveProfessionalBySlug(slug, "en", company);
  if (!specialist) notFound();

  // Live relationship: derived from the professional's own API specialities
  // (canonical practice slugs), never the legacy demo map — so a profile can
  // never surface a stale practice↔professional pairing.
  const practices = await getSpecialistPractices(specialist, "en");

  // Guarded JSON-LD — absent data is never emitted (no empty reviews,
  // no empty offer catalog, no zero-rating aggregates, no empty languages).
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}/en/professional/${slug}`,
    name: specialist.name,
    description: specialist.bio,
    image: specialist.image,
    url: `${SITE_URL}/en/professional/${slug}`,
    medicalSpecialty: specialist.specialty,
    worksFor: { "@id": `${SITE_URL}/#clinic` },
    address: {
      "@type": "PostalAddress",
      streetAddress: specialist.location.address,
      addressLocality: specialist.location.city,
      addressCountry: "MA",
    },
    areaServed: "Casablanca",
  };

  if (specialist.rating > 0 && specialist.reviewCount > 0) {
    jsonLd.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: specialist.rating,
      reviewCount: specialist.reviewCount,
      bestRating: 5,
    };
  }

  if (specialist.reviews.length > 0) {
    jsonLd.review = specialist.reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      reviewBody: r.text,
    }));
  }

  if (specialist.services.length > 0) {
    jsonLd.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: specialist.services.map((s) => s.title).join(", "),
      itemListElement: specialist.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: s.title,
          description: s.description,
        },
        price: s.price,
        priceCurrency: "MAD",
      })),
    };
  }

  if (specialist.languages.length > 0) {
    jsonLd.availableLanguage = specialist.languages;
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <Breadcrumbs labels={{ [slug]: specialist.name }} />
        <SpecialistDetail specialist={specialist} practices={practices} />
      </main>
      <LegalFooter locale="en" />
    </>
  );
}
