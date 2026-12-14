/**
 * Breadcrumbs — renders a JSON-LD BreadcrumbList structured data schema for SEO.
 * Visually hidden (sr-only) — only the JSON-LD schema is visible to search engines.
 * Generates breadcrumb trail based on the current URL pathname.
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_URL } from "@/lib/site-config";
import { safeDecodeURI } from "@/lib/href";

interface BreadcrumbItem {
  label: string;
  href: string;
}

const routeLabels: Record<string, Record<string, string>> = {
  fr: {
    "about-us": "À propos",
    clinique: "Clinique",
    "wenaya-casablanca": "Wenaya Casablanca",
    articles: "Blog",
    produits: "Boutique",
    pratiques: "Pratiques",
    faq: "FAQ",
    "contact-us": "Contact",
    "terms-and-conditions": "Conditions Générales",
    "terms-of-sale": "Conditions générales de vente",
    "privacy-policy": "Politique de Confidentialité",
    login: "Connexion",
    professional: "Spécialistes",
    solutions: "Solutions",
    entreprises: "Entreprises",
    corporate: "Entreprises",
    programmes: "Programmes",
    "seance-de-groupe": "Séances de groupe",
    "parcours-de-soins": "Parcours de soins",
    "maux-troubles": "Maux & troubles",
  },
  en: {
    "about-us": "About Us",
    clinique: "Clinic",
    "wenaya-casablanca": "Wenaya Casablanca",
    articles: "Blog",
    produits: "Products",
    pratiques: "Practices",
    faq: "FAQ",
    "contact-us": "Contact",
    "terms-and-conditions": "Terms & Conditions",
    "terms-of-sale": "General Terms and Conditions of Sale",
    "privacy-policy": "Privacy Policy",
    login: "Login",
    professional: "Specialists",
    solutions: "Solutions",
    entreprises: "Enterprise",
    corporate: "Enterprise",
    programmes: "Programs",
    "seance-de-groupe": "Group Sessions",
    "parcours-de-soins": "Care Pathways",
    "health-needs": "Health Needs",
  },
};

export default function Breadcrumbs({ labels }: { labels?: Record<string, string> }): React.JSX.Element | null {
  const pathname = usePathname();
  const locale = pathname.startsWith("/en") ? "en" : "fr";

  if (pathname === "/" || pathname === "/en") return null;

  const segments = pathname
    .split("/")
    .filter(Boolean)
    .map((segment) => safeDecodeURI(segment));
  const homeHref = locale === "en" ? "/en" : "/";
  const items: BreadcrumbItem[] = [];
  let path = locale === "en" ? "/en" : "";

  for (const segment of segments) {
    if (segment === "en" && path === "/en") continue;
    path += `/${segment}`;
    // These segments group clinic routes but have no index page of their own.
    if (path === "/clinique" || path === "/en/clinic") continue;
    const label = labels?.[segment] || routeLabels[locale]?.[segment] || segment;
    const href = path === "/professional" || path === "/en/professional"
      ? `${locale === "en" ? "/en" : ""}/search/all`
      : path;
    items.push({ label, href });
  }

  if (items.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label={locale === "en" ? "Breadcrumb" : "Fil d'Ariane"}
        className="sr-only"
      >
        <ol className="flex items-center gap-1.5 text-xs text-[#0B1220]/40">
          <li>
            <Link
              href={homeHref}
              className="hover:text-[#B88A5A] transition-colors"
            >
              {locale === "en" ? "Home" : "Accueil"}
            </Link>
          </li>
          {items.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1.5">
              <svg
                className="w-3 h-3 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              {i === items.length - 1 ? (
                <span className="text-[#0B1220]/70 font-medium">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-[#B88A5A] transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
