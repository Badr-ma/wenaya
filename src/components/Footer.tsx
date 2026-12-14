/**
 * Site Footer — full-width dark footer with logo, description, nav columns (solutions,
 * services, company, legal), social icons, newsletter input, and copyright.
 * Features: GSAP fade-in animation, newsletter form, and social media links.
 */
"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { SOCIAL_ICON_PATHS } from "@/lib/social-icons";
import { BUSINESS_INFO, SOCIAL_URLS } from "@/lib/business-info";
import DataProtectionNotice from "@/components/legal/DataProtectionNotice";
import Link from "next/link";
import { gsap } from "gsap";
import { useLocale } from "@/contexts/LanguageContext";
import { h, groupSessionsHref, clinicHref } from "@/lib/href";
import type { FooterContent } from "@/lib/homepage-types";


const socialUrls = SOCIAL_URLS;

const navUrls = ["/clinique/wenaya-casablanca", "/pratiques", "/seance-de-groupe", "/corporate", "/faq"];
const legalUrls = ["/privacy-policy", "/terms-and-conditions"];

interface FooterProps {
  content?: FooterContent;
}

export default function Footer({ content }: FooterProps): React.JSX.Element {
  const { t, tRaw, locale } = useLocale();

  const navLinks = tRaw<string[]>("footer.navigation.links");
  const legalLinks = tRaw<string[]>("footer.infosLegales.links");
  const contactRaw = tRaw<{ title: string; phone: string; contact: string; address: string }>("footer.contact");
  const socials = tRaw<string[]>("footer.socials");

  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const body = bodyRef.current;
    if (!el || !body) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        body,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={sectionRef} className="bg-[#0B1220] relative overflow-hidden py-10 sm:py-20 lg:py-24">
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(21,154,169,0.06) 0%, transparent 65%)" }}
      />
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle at center, rgba(184,138,90,0.04) 0%, transparent 60%)" }}
      />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="relative w-[clamp(300px,90vw,2200px)] aspect-[1097/222] opacity-[0.06]">
          <Image src="/images/logo-full.png" alt="" fill className="object-contain brightness-0 invert" sizes="90vw" />
        </div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden>
        <div className="relative w-[clamp(300px,90vw,2200px)] aspect-[1097/222] opacity-[0.015] blur-[6px]">
          <Image src="/images/logo-full.png" alt="" fill className="object-contain brightness-0 invert" sizes="90vw" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div ref={bodyRef} className="flex justify-center">
          <div
            className="w-full max-w-[840px] rounded-3xl p-5 sm:p-10 lg:p-16 border border-white/[0.06] relative overflow-hidden"
            style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.03)" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#159AA9]/8 via-[#0B1220] to-[#B88A5A]/4" />
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#B88A5A]/6 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B88A5A]/20 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 lg:gap-8 mb-8 lg:mb-14">
                <div>
                  <Image
                    src="/images/logo-full.png"
                    alt="Wenaya"
                    width={1097}
                    height={222}
                    className="h-6 sm:h-8 w-auto brightness-0 invert"
                  />
                  <p className="text-white/45 text-sm mt-2 sm:mt-3 lg:mt-4 max-w-sm leading-relaxed">
                    {content?.desc ?? t("footer.desc")}
                  </p>
                </div>
                <div className="flex items-center gap-2.5 lg:gap-3">
                  {socials.map((label: string) => (
                    <a
                      key={label}
                      href={socialUrls[label] || "#"}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white/[0.05] hover:bg-[#B88A5A] flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 group border border-white/[0.06]"
                      aria-label={label}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={SOCIAL_ICON_PATHS[label] || ""} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:gap-x-8 lg:gap-y-8">
                <div>
                  <h4 className="text-white/30 font-heading font-semibold text-xs mb-3 lg:mb-6 uppercase tracking-[0.15em]">
                    {t("footer.navigation.title")}
                  </h4>
                  <ul className="space-y-2 lg:space-y-3">
                    {navLinks.map((label: string, i: number) => (
                      <li key={label}>
                        <Link href={navUrls[i] === "/clinique/wenaya-casablanca" ? clinicHref(locale) : navUrls[i] === "/seance-de-groupe" ? groupSessionsHref(locale) : h(locale, navUrls[i] || "#")} className="text-white/45 hover:text-white transition-all duration-300 text-sm leading-relaxed">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-span-2 lg:col-span-2">
                  <div className="mb-3 lg:mb-6">
                    <h4 className="text-white/30 font-heading font-semibold text-xs uppercase tracking-[0.15em]">
                      {t("footer.infosLegales.title")}
                    </h4>
                  </div>
                  <ul className="space-y-2 lg:space-y-3">
                    {legalLinks.map((label: string, i: number) => (
                      <li key={label}>
                        <Link href={h(locale, legalUrls[i] || "#")} className="text-white/45 hover:text-white transition-all duration-300 text-sm leading-relaxed">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <DataProtectionNotice
                    locale={locale}
                    showLogo
                    showPrivacyLink={false}
                    compact
                    className="mt-4 border-t border-white/[0.08] pt-3"
                  />
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <h4 className="text-white/30 font-heading font-semibold text-xs mb-3 lg:mb-6 uppercase tracking-[0.15em]">
                    {contactRaw.title}
                  </h4>
                  <ul className="space-y-2 lg:space-y-3">
                    <li>
                      <a href={`tel:${contactRaw.phone.replace(/\s/g, "")}`} className="text-white/45 hover:text-white transition-all duration-300 text-sm leading-relaxed">
                        {contactRaw.phone}
                      </a>
                    </li>
                    <li>
                      <Link href={h(locale, "/contact-us")} className="text-white/45 hover:text-white transition-all duration-300 text-sm leading-relaxed">
                        {contactRaw.contact}
                      </Link>
                    </li>
                    <li className="text-white/45 text-sm leading-relaxed">
                      {contactRaw.address}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-white/[0.08] mt-8 lg:mt-12 pt-4 lg:pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 lg:gap-4">
                <p className="text-white/25 text-xs">
                  {t("footer.copyright").replace("{year}", String(new Date().getFullYear()))}
                </p>
                <p className="text-white/20 text-xs">
                  {BUSINESS_INFO.hours[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <Image src="/payments/payzone.png" width={1162} height={120} unoptimized
          alt="3D Secure · Payzone · Visa · Mastercard" className="h-auto w-full max-w-[520px]" />
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm underline-offset-4">
          <Link href={h(locale, "/terms-of-sale")} className="text-white underline">
            {locale === "fr" ? "Conditions générales de vente" : "General Terms and Conditions of Sale"}
          </Link>
          <button type="button" onClick={() => window.dispatchEvent(new Event("wenaya:open-cookie-settings"))}
            className="text-white/70 underline">{locale === "fr" ? "Préférences cookies" : "Cookie preferences"}</button>
        </div>
      </div>
    </footer>
  );
}
