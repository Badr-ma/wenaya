/**
 * Quick Access Section — four-card navigation hub (homepage).
 *
 * Helps visitors who already know what they're looking for: needs/symptoms,
 * pathologies, care disciplines, or a specific practitioner. Cards link to
 * existing project routes. Content driven via i18n quickAccess block.
 *
 * Visual: ivory bg, gold eyebrow, heading-serif H2, 4 editorial cards with a
 * landscape image strip, thin bronze rule, navy title/body, bronze CTA.
 * GSAP entrance gated on useIntersectionDeferred. Reduced-motion safe.
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useLocale } from "@/contexts/LanguageContext";
import { clinicHref, healthNeedsHref, h, type HrefLocale } from "@/lib/href";
import { useIntersectionDeferred } from "@/hooks/useDeferredSetup";
import type { QuickLinksContent } from "@/lib/homepage-types";
import SubtitleSplit from "@/components/SubtitleSplit";

interface QuickAccessProps {
  content?: QuickLinksContent;
  images?: (string | null)[];
}

/**
 * CTA routes — reuse existing valid project routes only, locale-aware via h().
 * Card 0 (Needs & goals) links to the configurator coming-soon page; its EN
 * segment differs (/en/configurator vs /configurateur), so it uses the
 * dedicated configuratorHref resolver instead of the /en-prefix h() helper.
 * Practice image strips come from the live practice API (via the `images`
 * prop), except for the cards listed in LOCAL_IMAGE_OVERRIDES, which use the
 * local editorial photos below. A missing or broken image hides the strip,
 * leaving the navy frame.
 */
const LINKS: { getHref: (locale: HrefLocale) => string; image: string | null }[] = [
  { getHref: healthNeedsHref, image: null },
  { getHref: (locale) => `${clinicHref(locale)}#pathologies`, image: null },
  { getHref: (locale) => h(locale, "/pratiques"), image: null },
  { getHref: (locale) => h(locale, "/search/all"), image: "/images/diverse-team.jpg" },
];

/**
 * Local editorial overrides, keyed by card index, win over the API-provided
 * images. Card 0 ("Besoins & objectifs") intentionally ships a repo-owned
 * wellness photo instead of the API sophrologie strip, card 1
 * ("Pathologies & troubles") ships the clinical knee-evaluation photo instead
 * of the API kinesitherapie strip, card 2 ("Soins & spécialités") ships the
 * integrated-care-team photo instead of the API nutrition strip, and card 3
 * ("Professionnels") ships the medical-collaboration photo instead of the
 * API-derived strip.
 */
const LOCAL_IMAGE_OVERRIDES: Record<number, string> = {
  0: "/images/objectifs-bien-etre-bureau.webp",
  1: "/images/Évaluation%20clinique%20du%20genou%20en%20physiothérapie.png",
  2: "/images/%C3%89quipe%20de%20soins%20int%C3%A9gr%C3%A9s%20en%20consultation.png",
  3: "/images/Collaboration%20m%C3%A9dicale%20autour%20des%20soins.png",
};

export default function QuickAccessSection({ content, images }: QuickAccessProps): React.JSX.Element {
  const { locale, t, tRaw } = useLocale();
  const { elRef, ready } = useIntersectionDeferred();
  const [hiddenIdx, setHiddenIdx] = useState<number[]>([]);
  const links = tRaw<{ title: string; text: string; cta: string }[]>("quickAccess.links");

  const reduceMotion = (): boolean =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!ready) return;
    const el = elRef.current;
    if (!el) return;
    if (reduceMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".qa-card",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" },
        }
      );
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return (
    <section ref={elRef} className="bg-[#FAF8F4] py-14 sm:py-20 px-6" id="acces-directs">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 max-w-2xl mx-auto">
          <div className="mb-5 inline-flex items-center gap-2">
            <div className="h-px w-4 bg-[#B88A5A]/40" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#835C35]">
              {t("quickAccess.badge")}
            </span>
            <div className="h-px w-4 bg-[#B88A5A]/40" />
          </div>
          <h2
            className="text-[#0B1220] heading-serif text-[40px] sm:text-[50px] lg:text-[60px] leading-[1.02]"
            style={{
              fontFamily: "var(--font-manrope), 'Manrope', ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
              letterSpacing: "-0.015em",
            }}
          >
            <SubtitleSplit text={content?.heading ?? t("quickAccess.heading")} bronze={locale === "fr" ? "ce que vous cherchez ?" : "what you're looking for?"} darkClass="text-[#0B1220]" bronzeClass="text-[#835C35]" />
          </h2>
          <p className="text-[#2B2F36]/75 text-[13px] sm:text-[14px] lg:text-[15px] leading-relaxed max-w-lg mx-auto mt-4">
            {content?.sub ?? t("quickAccess.sub")}
          </p>
        </div>

        {/* 4-card grid — 1 col mobile, 2×2 tablet, 4 in a row desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {links.map((link, i) => {
            const src = LOCAL_IMAGE_OVERRIDES[i] ?? images?.[i] ?? LINKS[i].image;
            return (
            <Link
              key={i}
              href={LINKS[i].getHref(locale)}
              className="qa-card group flex flex-col overflow-hidden rounded-2xl bg-white border border-[rgba(184,138,90,0.14)] shadow-[0_1px_2px_rgba(11,18,32,0.04)] transition-colors duration-500 hover:border-[rgba(184,138,90,0.3)] hover:shadow-[0_14px_34px_rgba(11,18,32,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A5A]"
            >
              {/* Image strip */}
              <div className="relative aspect-[16/8] overflow-hidden bg-[#0B1220]">
                {src && !hiddenIdx.includes(i) && (
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw"
                    className="object-cover object-center"
                    onError={() => setHiddenIdx((prev) => [...prev, i])}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0B1220]/20 to-transparent" aria-hidden="true" />
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="w-8 h-[2px] bg-[#B88A5A] mb-4 sm:mb-5" aria-hidden="true" />
                <h3
                  className="text-[#0B1220] font-semibold text-base leading-snug tracking-[-0.01em]"
                  style={{ fontFamily: "var(--font-manrope), 'Manrope', ui-sans-serif, system-ui, sans-serif" }}
                >
                  {link.title}
                </h3>
                <p className="text-[#2B2F36]/75 text-[13px] leading-[1.65] mt-2">
                  {link.text}
                </p>

                {/* Custom editorial CTA tab — bottom-right, outlined, offset block */}
                <div className="mt-auto pt-5 sm:pt-6 flex justify-end">
                  <span className="qa-tab relative inline-flex h-9 items-center gap-2 rounded-lg border-[1.5px] border-[#B88A5A]/80 bg-white pl-4 pr-3.5 transition-colors duration-300 group-hover:bg-[#B88A5A]/5 group-hover:border-[#B88A5A]">
                    <span
                      className="absolute -top-[11.5px] -right-[11.5px] flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-[#B88A5A] bg-[#FAF8F4] text-[#835C35] transition-colors duration-300 group-hover:border-[#B88A5A] group-hover:bg-[#B88A5A] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-[13px] h-[13px]"
                        aria-hidden="true"
                      >
                        <path d="M19 5L15 17L12 5L9 17L5 5" />
                      </svg>
                    </span>
                    <span className="text-[12px] font-semibold tracking-[0.02em] text-[#835C35]">
                      {link.cta}
                    </span>
                    <svg
                      className="w-3.5 h-3.5 text-[#835C35]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
