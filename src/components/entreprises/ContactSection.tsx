/**
 * Contact — final conversion section for the corporate pages.
 * Two-column on desktop: LEFT = heading + contact details + external Google
 * Calendar booking CTA; RIGHT = the quote-request card posting to /api/contact.
 * The form sits on a white 16px-radius card over the warm sand surface.
 * Field order: company, firstName + lastName, email, phone, teamSize,
 * programmeLevel, project description, submit. The backend-required identity
 * fields (firstName, lastName, email) stay required; the rest are optional.
 * Keeps id="contact" and data-contact for anchor/scroll targets.
 */
"use client";

import { CORPORATE_CALENDAR_URL } from "@/lib/corporate-links";
import { httpRequest } from "@/lib/http-request";

import { BUSINESS_INFO } from "@/lib/business-info";
import { useRef, useEffect, useState } from "react";
import RequestPrivacyNotice from "@/components/legal/RequestPrivacyNotice";
import { trackConversion } from "@/lib/analytics";
import { gsap } from "gsap";
import { useLocale } from "@/contexts/LanguageContext";

type FormStatus = "idle" | "sending" | "success" | "error";

type SelectOption = { value: string; label: string };

export default function ContactSection() {
  const { t, tRaw, locale } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [companyName, setCompanyName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [programmeLevel, setProgrammeLevel] = useState("");
  const [description, setDescription] = useState("");

  const teamSizeOptions: SelectOption[] = tRaw<SelectOption[]>("entreprises.contactSection.teamSizeOptions") ?? [];
  const programmeLevelOptions: SelectOption[] = tRaw<SelectOption[]>("entreprises.contactSection.programmeLevelOptions") ?? [];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ct-head", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
      });
      gsap.fromTo(".ct-form", { opacity: 0, y: 16 }, {
        opacity: 1, y: 0, duration: 0.6, delay: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none none" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    try {
    setStatus("sending");
    const res = await httpRequest("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        companyName,
        firstName,
        lastName,
        email,
        phone,
        message: description,
        teamSize,
        programmeLevel,
        source: "corporate-quote",
      }),
      headers: { "Content-Type": "application/json" },
    });
    const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
    if (res.ok && data?.success === true) {
      setStatus("success");
      trackConversion("quote_request_received");
      setCompanyName("");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setTeamSize("");
      setProgrammeLevel("");
      setDescription("");
    } else {
      setStatus("error");
    }
    } catch {
      setStatus("error");
    }
  };

  const renderSelect = (
    id: string,
    name: string,
    label: string,
    placeholder: string,
    value: string,
    options: SelectOption[],
    onChange: (v: string) => void,
  ) => (
    <div>
      <label htmlFor={id} className={fieldLabelClass}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={name === "teamSize"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full h-[44px] appearance-none bg-white border border-[#0B1220]/[0.12] rounded-[10px] px-4 pr-10 text-sm outline-none transition-all duration-200 focus:border-[#B88A5A]/70 focus:bg-white focus-visible:ring-2 focus-visible:ring-[#B88A5A]/25 text-[#0B1220] ${value === "" ? "opacity-60" : ""}`}
        >
          <option value="" disabled className="text-[#0B1220]">
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="text-[#0B1220]">
              {opt.label}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0B1220]/40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </div>
  );

  const inputClass =
    "w-full h-[44px] bg-white border border-[#0B1220]/[0.12] rounded-[10px] px-4 text-[#0B1220] text-sm placeholder:text-[#0B1220]/30 outline-none focus:border-[#B88A5A]/70 focus:bg-white transition-all duration-200";
  const textareaClass =
    "w-full h-[72px] bg-white border border-[#0B1220]/[0.12] rounded-[10px] px-4 py-2.5 text-[#0B1220] text-sm leading-relaxed placeholder:text-[#0B1220]/30 outline-none focus:border-[#B88A5A]/70 focus:bg-white transition-all duration-200";
  const fieldLabelClass =
    "block text-[#0B1220]/45 text-xs font-semibold tracking-[0.05em] uppercase mb-1";

  return (
    <section id="contact" data-contact ref={sectionRef} className="relative bg-[#F2EDE4] py-10 sm:py-14 lg:py-18 px-4 sm:px-6 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: heading + contact details + booking CTA */}
          <div className="ct-head">
            <span className="inline-flex items-center gap-3 text-[#B88A5A] text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              <span className="w-8 h-px bg-[#B88A5A]/40" />
              {t("entreprises.contactSection.eyebrow")}
            </span>
            <h2 className="heading-serif text-[#0B1220] mt-5 leading-[1.06]" style={{ fontSize: "clamp(1.8rem, 2.9vw, 2.35rem)" }}>
              {t("entreprises.contactSection.heading")}
            </h2>
            <p className="text-[#2B2F36]/60 text-base leading-relaxed mt-4 max-w-md">
              {t("entreprises.contactSection.sub")}
            </p>

            <ul className="mt-9 space-y-5">
              <li className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#B88A5A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#0B1220]/40 text-[11px] font-semibold uppercase tracking-[0.12em]">{t("entreprises.contactSection.emailLabel")}</p>
                  <a href="mailto:corporate@wenaya.com" className="text-[#0B1220] text-sm font-medium transition-colors hover:text-[#B88A5A]">
                    {t("entreprises.contactSection.email")}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#B88A5A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#0B1220]/40 text-[11px] font-semibold uppercase tracking-[0.12em]">{t("entreprises.contactSection.phoneLabel")}</p>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-[#0B1220] text-sm font-medium transition-colors hover:text-[#B88A5A]">
                    {t("entreprises.contactSection.phone")}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[#B88A5A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[#0B1220]/40 text-[11px] font-semibold uppercase tracking-[0.12em]">{t("entreprises.contactSection.addressLabel")}</p>
                  <p className="text-[#0B1220] text-sm font-medium">{t("entreprises.contactSection.address")}</p>
                </div>
              </li>
            </ul>

            <div className="mt-10">
              <a
                href={CORPORATE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("entreprises.contactSection.bookingAria")}
                className="group inline-flex items-center justify-center gap-2.5 h-13 px-8 rounded-lg text-white text-base font-semibold bg-[#0B1220] transition-all duration-300 hover:bg-[#B88A5A] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A5A]"
              >
                {t("entreprises.contactSection.bookingCta")}
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
              <p className="text-[#0B1220]/40 text-xs mt-5 tracking-[0.05em]">
                {t("entreprises.cta.contact")}
              </p>
            </div>
          </div>

          {/* Right: quote request form */}
          <div className="ct-form lg:sticky lg:top-24 bg-white rounded-2xl shadow-[0_18px_50px_rgba(11,18,32,0.08)] p-4 sm:p-5">
            <h3 className="text-[#0B1220] font-semibold text-xl leading-snug tracking-[-0.01em]">
              {t("entreprises.contactSection.quoteHeading")}
            </h3>
            <p className="text-[#2B2F36]/60 text-base leading-relaxed mt-1.5">
              {t("entreprises.contactSection.quoteSub")}
            </p>

            <form onSubmit={handleSubmit} className="space-y-2 mt-4">
              <div>
                <label htmlFor="ct-company" className={fieldLabelClass}>
                  {t("entreprises.contactSection.companyNameLabel")}
                </label>
                <input
                  id="ct-company"
                  required
                  type="text"
                  autoComplete="organization"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className={inputClass}
                  placeholder={t("entreprises.contactSection.companyNamePlaceholder")}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="ct-firstname" className={fieldLabelClass}>
                    {t("entreprises.contactSection.firstNameLabel")}
                  </label>
                  <input
                    id="ct-firstname"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={inputClass}
                    placeholder={t("entreprises.contactSection.firstNamePlaceholder")}
                  />
                </div>
                <div>
                  <label htmlFor="ct-lastname" className={fieldLabelClass}>
                    {t("entreprises.contactSection.lastNameLabel")}
                  </label>
                  <input
                    id="ct-lastname"
                    type="text"
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={inputClass}
                    placeholder={t("entreprises.contactSection.lastNamePlaceholder")}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ct-request-email" className={fieldLabelClass}>
                  {t("entreprises.contactSection.emailFieldLabel")}
                </label>
                <input
                  id="ct-request-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder={t("entreprises.contactSection.emailFieldPlaceholder")}
                />
              </div>

              <div>
                <label htmlFor="ct-phone" className={fieldLabelClass}>
                  {t("entreprises.contactSection.phoneFieldLabel")}
                </label>
                <input
                  id="ct-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                  placeholder={t("entreprises.contactSection.phonePlaceholder")}
                />
              </div>

              {renderSelect(
                "ct-team-size",
                "teamSize",
                t("entreprises.contactSection.teamSizeLabel"),
                t("entreprises.contactSection.teamSizePlaceholder"),
                teamSize,
                teamSizeOptions,
                setTeamSize,
              )}

              {renderSelect(
                "ct-programme-level",
                "programmeLevel",
                t("entreprises.contactSection.programmeLevelLabel"),
                t("entreprises.contactSection.programmeLevelPlaceholder"),
                programmeLevel,
                programmeLevelOptions,
                setProgrammeLevel,
              )}

              <div>
                <label htmlFor="ct-description" className={fieldLabelClass}>
                  {t("entreprises.contactSection.descriptionLabel")}
                </label>
                <textarea
                  id="ct-description"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={textareaClass}
                  placeholder={t("entreprises.contactSection.descriptionPlaceholder")}
                />
              </div>

              <div>
                <RequestPrivacyNotice locale={locale} purpose="corporate" />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2.5 w-full h-[44px] px-8 rounded-[10px] text-white text-sm font-semibold tracking-wide bg-[#0B1220] transition-all duration-300 hover:bg-[#0B1220]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A5A] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? t("entreprises.contactSection.fetching") : t("entreprises.contactSection.submit")}
                </button>
              </div>

              {status === "success" && (
                <p role="status" className="text-green-700 text-sm">{t("entreprises.contactSection.success")}</p>
              )}
              {status === "error" && (
                <p role="alert" className="text-red-600 text-sm">{t("entreprises.contactSection.error")}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
