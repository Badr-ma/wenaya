import LegalFooter from "@/components/legal/LegalFooter";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SpecialistDetail from "@/components/specialistes/SpecialistDetail";
import { getLiveProfessionalBySlug, getSpecialistPractices } from "@/lib/professionals-detail";
import { SITE_URL, OG_DEFAULTS } from "@/lib/site-config";
import { languageAlternates } from "@/lib/hreflang";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ company?: string | string[] }>;
}

/**
 * No generateStaticParams here: this page reads `?company=`, so it is always rendered on request.
 * If the professionals API was unreachable during a build, the empty params list made Next.js mark the
 * route static, and every profile then failed at runtime with a 500 (DYNAMIC_SERVER_USAGE).
 * Upstream responses are still cached by the API client.
 */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { company } = await searchParams;
  const specialist = await getLiveProfessionalBySlug(slug, "fr", company);
  if (!specialist) return {};

  const description = [
    `${specialist.name}, ${specialist.role} à Casablanca.`,
    ...(specialist.yearsExperience > 0 ? [`${specialist.yearsExperience} ans d'expérience.`] : []),
    ...(specialist.specialtyTags.length > 0 ? [`${specialist.specialtyTags.slice(0, 3).join(", ")}.`] : []),
  ].join(" ");

  return {
    title: `${specialist.name} — ${specialist.role} — Casablanca`,
    description,
    keywords: [specialist.name, specialist.role, specialist.specialty, "Casablanca", "Wenaya", ...specialist.specialtyTags],
    alternates: { canonical: `${SITE_URL}/professional/${slug}`, languages: languageAlternates(`/professional/${slug}`) },
    openGraph: {
      ...OG_DEFAULTS,
      title: `${specialist.name} — ${specialist.role}`,
      description,
      url: `${SITE_URL}/professional/${slug}`,
      type: "profile",
      images: [{ url: specialist.image, width: 400, height: 400, alt: specialist.name }],
    },
    twitter: {
      card: "summary",
      title: `${specialist.name} — ${specialist.role}`,
      description,
      images: [specialist.image],
    },
  };
}

export default async function SpecialistPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { company } = await searchParams;
  const specialist = await getLiveProfessionalBySlug(slug, "fr", company);
  if (!specialist) notFound();

  // Live relationship: derived from the professional's own API specialities
  // (canonical practice slugs), never the legacy demo map — so a profile can
  // never surface a stale practice↔professional pairing.
  const practices = await getSpecialistPractices(specialist, "fr");

  // Guarded JSON-LD — absent data is never emitted (no empty reviews,
  // no empty offer catalog, no zero-rating aggregates, no empty languages).
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/professional/${slug}`,
    name: specialist.name,
    description: specialist.bio,
    image: specialist.image,
    url: `${SITE_URL}/professional/${slug}`,
    knowsAbout: specialist.specialty || undefined,
    affiliation: { "@id": `${SITE_URL}/#medicalclinic-fr` },
  };

  if (specialist.languages.length > 0) {
    jsonLd.knowsLanguage = specialist.languages;
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <Breadcrumbs labels={{ [slug]: specialist.name }} />
        <SpecialistDetail specialist={specialist} practices={practices} />
      </main>
      <LegalFooter locale="fr" />
    </>
  );
}
