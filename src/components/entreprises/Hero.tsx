/**
 * Corporate hero - cinematic full-bleed hero aligned to the HOMEPAGE hero
 * design language (src/components/HeroSection.tsx): full-bleed photograph,
 * directional + top-fade overlays, vertically centered content, Manrope 500
 * H1 (clamp 2.2-3.9rem, 1.08 leading) with a bronze gradient accent line,
 * rounded-xl `h-11 px-7` pill CTAs, and a homepage-style trust/metrics row
 * (hairline border-t, white/90 bold values, white/32 micro labels). Wenaya
 * copy, image, CTA destinations (external audit calendar + `#downloads`),
 * value bullets and the 4 metrics + partner logo are all preserved - only the
 * visual language changed. No bottom melt: the next section (TrustBand) is a
 * light band, so the overlay fades cleanly to the section edge.
 *
 * No entrance animation: all content paints in the initial HTML with no
 * opacity gates or transform tweens. The background media owns its own
 * reduced-motion fallback separately.
 */
"use client";

import { CORPORATE_CALENDAR_URL } from "@/lib/corporate-links";
import Image from "next/image";
import CorporateHeroVideo from "./corporate-hero/CorporateHeroVideo";
import { useLocale } from "@/contexts/LanguageContext";

const STAT_ORDER = [
  // first metric — five-column grid column 1 (left)
  "order-1 lg:order-none lg:col-start-1 lg:row-start-1",
  // second metric — column 2 (left), right-aligned on mobile
  "order-1 lg:order-none lg:col-start-2 lg:row-start-1",
  // third metric — column 4 (right of the centred logo)
  "order-3 lg:order-none lg:col-start-4 lg:row-start-1",
  // fourth metric — column 5 (right), right-aligned on mobile
  "order-3 lg:order-none lg:col-start-5 lg:row-start-1",
];

export default function Hero(): React.JSX.Element {
  const { t, tRaw, locale } = useLocale();
  const bullets = tRaw<string[]>("entreprises.hero.bullets");
  const metrics = tRaw<{ number: string; label: string }[]>("entreprises.approach.stats");

  return (
    <section
      data-section-bg="dark"
      aria-label={t("entreprises.hero.badge")}
      className="relative flex items-center overflow-hidden bg-[#0B1220] min-h-[calc(100vh-80px)] pt-20"
    >
      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Background Ã¢â‚¬â€ full-bleed video Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <CorporateHeroVideo className="z-0" />
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(11,18,32,.92), rgba(11,18,32,.88))" }} />

      {/* Ã¢â€â‚¬Ã¢â€â‚¬ Content Ã¢â‚¬â€ homepage container + centered copy Ã¢â€â‚¬Ã¢â€â‚¬ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-8 sm:pt-12 pb-16 sm:pb-20">
        {/* Eyebrow */}
        <p className="hero-eyebrow flex items-center gap-2.5 mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B88A5A]" aria-hidden="true" />
          <span className="text-[#B88A5A] text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase">
            {t("entreprises.hero.badge")}
          </span>
        </p>

        {/* H1 Ã¢â‚¬â€ exactly one, two lines, bronze gradient accent on line 2 */}
        <h1
          className="max-w-[680px] text-white leading-[1.08]"
          style={{
            fontFamily: "var(--font-manrope), 'Manrope', ui-sans-serif, system-ui, sans-serif",
            fontSize: "clamp(2.2rem, 4vw, 3.9rem)",
            fontWeight: 500,
            letterSpacing: "-0.02em",
          }}
        >
          <span className="hero-line block">{t("entreprises.hero.heading1")}</span>
          <span className="hero-line block">
            <span
              style={{
                background: "linear-gradient(135deg, #D4A870 0%, #B88A5A 45%, #E8C99A 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {t("entreprises.hero.heading2")}
            </span>
          </span>
        </h1>

        {/* Single supporting paragraph */}
        <p
          className="hero-sub mt-6 max-w-[560px] leading-[1.78]"
          style={{ color: "rgba(255,255,255,0.88)", fontSize: "clamp(0.93rem, 1.4vw, 1.05rem)" }}
        >
          {t("entreprises.hero.desc")}
        </p>

        {/* CTAs Ã¢â‚¬â€ homepage pills; primary solid bronze (external), secondary outline */}
        <div className="hero-cta mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <a
            href={CORPORATE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-11 px-7 rounded-xl text-white text-[13.5px] font-semibold transition-all duration-300 hover:-translate-y-px hover:brightness-110 active:translate-y-0"
            style={{ background: "#B88A5A" }}
            aria-label={`${t("entreprises.hero.cta1")} (${locale === "en" ? "opens in a new tab" : "s'ouvre dans un nouvel onglet"})`}
          >
            {t("entreprises.hero.cta1")}
          </a>
          <a
            href="#downloads"
            className="inline-flex items-center justify-center h-11 px-7 rounded-xl border border-white/60 text-[13.5px] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
          >
            {t("entreprises.hero.cta2")}
          </a>
        </div>

        {/* Value bullets */}
        <ul className="ch-proof mt-9 flex flex-col gap-2.5">
          {bullets.map((bullet, i) => (
            <li
              key={`${i}-${bullet}`}
              className="flex items-start gap-3 text-sm text-white/92"
            >
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-[#B88A5A]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M21 12H3" />
              </svg>
              {bullet}
            </li>
          ))}
        </ul>

        {/* Trust/metrics row Ã¢â‚¬â€ homepage trust-bar language (hairline top border).
            Desktop (lg) uses five symmetric columns [1fr 1fr auto 1fr 1fr]: the
            two metrics then the logo sit in the left tracks and the two metrics
            right in the right tracks, so the logo column centre always equals the
            row centre. Each stat is its own min-w-0 wrapper (number over label)
            so labels wrap within their track instead of colliding. */}
        <div className="ch-stats mt-10 sm:mt-20 pt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/[0.08] lg:grid-cols-[1fr_1fr_auto_1fr_1fr] lg:items-start lg:gap-x-10">
          {metrics.map((m, i) => {
            const mobileRight = i % 2 === 1;
            const rightGroup = i >= 2;
            return (
              <div
                key={`stat-${i}-${m.label}`}
                className={`min-w-0 ${STAT_ORDER[i]} flex flex-col ${
                  mobileRight ? "items-end" : "items-start"
                } ${rightGroup ? "lg:items-end" : "lg:items-start"}`}
              >
                <span className="whitespace-nowrap font-heading font-bold text-[22px] tracking-tight text-white/90">
                  {m.number}
                </span>
                <p className="mt-1.5 max-w-full text-[11.5px] leading-snug text-white/70">
                  {m.label}
                </p>
              </div>
            );
          })}

          <span className="ch-logo order-2 col-start-1 col-end-3 flex items-center justify-center py-1 lg:order-none lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:py-0">
            <span className="relative block aspect-[1204/293] w-[104px] sm:w-[132px] lg:w-[190px]">
              <Image
                src="/images/Logo%20Corpo%2023%20sept.%202026%2C%2010_15_58.png"
                alt={t("entreprises.hero.logoAlt")}
                fill
                priority
                sizes="(min-width: 1024px) 190px, (min-width: 640px) 132px, 104px"
                className="object-cover object-[50%_52.5%]"
              />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}


