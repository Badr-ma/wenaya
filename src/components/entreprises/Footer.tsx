/**
 * Corporate Footer — simplified footer specifically for the /corporate pages.
 * Dark background with logo, nav links, social icons, and legal links.
 * Separate from the main site Footer for a consistent B2B experience.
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
import { aboutHref, h } from "@/lib/href";

const socialLinks = Object.keys(SOCIAL_URLS).map(label => ({ label, path: SOCIAL_ICON_PATHS[label] }));

export default function EntreprisesFooter(): React.JSX.Element {
  const { t, tRaw, locale } = useLocale();

  const footerSolutions = tRaw<{title: string; links: string[]}>("entreprises.footer.solutions");
  const footerResources = tRaw<{title: string; links: string[]}>("entreprises.footer.resources");
  const footerContactRaw = tRaw<{title: string; phone: string; address: string; city: string; email: string}>("entreprises.footer.contact");
  const footerAPropos = tRaw<{title: string; links: string[]}>("entreprises.footer.aPropos");

  const footerLinks = [
    footerSolutions,
    footerResources,
    {
      title: footerContactRaw.title,
      links: [footerContactRaw.phone, footerContactRaw.address, footerContactRaw.city, footerContactRaw.email],
    },
    footerAPropos,
  ];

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
    <footer ref={sectionRef} className="bg-[#0B1220] relative overflow-hidden py-16 sm:py-24">
      {/* Teal glow — different from Cta's bronze glow */}
      <div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(21,154,169,0.06) 0%, transparent 65%)" }}
      />
      {/* Bronze accent glow */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle at center, rgba(184,138,90,0.04) 0%, transparent 60%)" }}
      />
      {/* Logo background watermark */}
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
            className="w-full max-w-[840px] rounded-3xl p-6 sm:p-12 lg:p-16 border border-white/[0.06] relative overflow-hidden"
            style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.03)" }}
          >
            {/* Dark gradient bg like Pour vos dirigeants */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#159AA9]/8 via-[#0B1220] to-[#B88A5A]/4" />
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#B88A5A]/6 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B88A5A]/20 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-14">
                <div>
                  <Image
                    src="/images/logo-full.png"
                    alt="Wenaya"
                    width={1097}
                    height={222}
                    className="h-7 sm:h-8 w-auto brightness-0 invert"
                  />
                  <p className="text-white/45 text-sm mt-4 max-w-sm leading-relaxed">
                    {t("entreprises.footer.desc")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {socialLinks.filter((s) => SOCIAL_URLS[s.label]).map((s) => {
                    const urls = SOCIAL_URLS;
                    return (
                      <a
                        key={s.label}
                        href={urls[s.label] || "#"}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-[#B88A5A] flex items-center justify-center text-white/40 hover:text-white transition-all duration-300 group border border-white/[0.06]"
                        aria-label={s.label}
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d={s.path} />
                        </svg>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                {footerLinks.map((group) => {
                  const isContact = group.links.length === 4 && group.links[1] === footerContactRaw.address;
                  const groupUrls = isContact
                    ? null
                    : group.title === footerSolutions.title
                      ? [h(locale, "/corporate")]
                      : group.title === footerResources.title
                        ? [h(locale, "/faq")]
                        : group.title === footerAPropos.title
                          ? [aboutHref(locale), h(locale, "/pratiques")]
                          : null;
                  return (
                    <div key={group.title}>
                      <h4 className="text-white/30 font-heading font-semibold text-xs mb-6 uppercase tracking-[0.15em]">
                        {group.title}
                      </h4>
                      <ul className="space-y-3">
                        {group.links.map((link, i) => {
                          let href: string | null;
                          let external = false;
                          if (isContact) {
                            if (i === 0) { href = `tel:${footerContactRaw.phone.replace(/\s/g, "")}`; external = true; }
                            else if (i === 3) { href = `mailto:${footerContactRaw.email}`; external = true; }
                            else href = null;
                          } else {
                            href = groupUrls?.[i] ?? null;
                          }
                          if (href === null) {
                            return <li key={link} className="text-white/45 text-sm leading-relaxed">{link}</li>;
                          }
                          const cls = "text-white/45 hover:text-white transition-all duration-300 text-sm leading-relaxed";
                          if (external) {
                            return <li key={link}><a href={href} className={cls}>{link}</a></li>;
                          }
                          return <li key={link}><Link href={href} className={cls}>{link}</Link></li>;
                        })}
                      </ul>
                    </div>
                  );
                })}

              </div>

              <div className="border-t border-white/[0.08] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-white/25 text-xs">
                  {t("entreprises.footer.copyright").replace("{year}", String(new Date().getFullYear()))}
                </p>
                <p className="text-white/20 text-xs">
                  {BUSINESS_INFO.hours[locale]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    <div className="max-w-7xl mx-auto px-6 pb-6 text-white/60"><DataProtectionNotice locale={locale} /><button type="button" onClick={() => window.dispatchEvent(new Event("wenaya:open-cookie-settings"))} className="mt-2 text-xs underline underline-offset-4">{locale === "fr" ? "Préférences cookies" : "Cookie preferences"}</button></div>
    </footer>
  );
}

