import LegalFooter from "@/components/legal/LegalFooter";
/**
 * 404 Not Found page — displayed when a route doesn't match any page.
 * Marked noindex so search engines don't index error pages.
 * Includes a large "404" visual, bilingual message, and a back-to-home CTA.
 */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Introuvable — 404",
  description:
    "La page que vous recherchez n'existe pas ou a été déplacée. Retournez à l'accueil de Wenaya pour découvrir nos services de santé intégrée à Casablanca.",
  robots: { index: false, follow: true },
};

export default function NotFound(): React.JSX.Element {
  return (
    <>
      <main className="min-h-screen bg-[#F2EFE9] flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-lg">
          <span className="font-mono text-8xl sm:text-9xl font-bold text-[#0B1220]/5 select-none">
            404
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1220] -mt-6 mb-3 font-serif italic">
            Page introuvable
          </h1>
          <p className="text-[#0B1220]/60 text-sm sm:text-base mb-8 leading-relaxed">
            La page que vous cherchez n&apos;existe pas ou a été déplacée.
            <br />
            <span className="font-medium text-[#0B1220]/40">The page you&apos;re looking for doesn&apos;t exist or has been moved.</span>
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1220] text-[#F2EFE9] text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
      <LegalFooter locale="fr" />
    </>
  );
}
