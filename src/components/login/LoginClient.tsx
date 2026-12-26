/**
 * Patient Login — patient sign-in for the Wenaya patient space.
 *
 * Minimal centered column: brand, "Wenaya pour les patients", supporting line,
 * email + password fields and a functional submit wired to the same-origin BFF
 * (`POST /api/auth/login` then `GET /api/auth/me`). Patient auth is enabled by
 * default; if an admin disables it (`PATIENT_AUTH_ENABLED=false`) the server
 * answers `not-enabled` and the UI shows the unavailable notice. On success the
 * user goes directly to the localized account page.
 * Shared by the French (/login) and English (/en/login) routes.
 *
 * `returnTo` (optional, same-origin only) resumes an interrupted flow — e.g. the
 * group-session booking panel redirects anonymous visitors here carrying their
 * chosen slot in the query, and on success the client returns to that exact URL
 * so the selection is restored. `safeReturnPath` rejects anything that is not a
 * root-relative internal path (external, protocol-relative or backslash tricks)
 * and never bounces back to a login route, so the param cannot be used as an
 * open redirect. Without a usable `returnTo` the account page is opened.
 */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import { useLocale } from "@/contexts/LanguageContext";
import { h } from "@/lib/href";
import { safeReturnPath, withReturnTo } from "@/lib/safe-return-path";
import { loginPatient, type PatientAuthResult } from "@/lib/patient-auth-client";

export default function LoginClient({ returnTo }: { returnTo?: string }) {
  const { locale, t } = useLocale();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notEnabled, setNotEnabled] = useState(false);
  const [error, setError] = useState<string>();

  /** Validated destination for the interrupted flow (null = open My account). */
  const back = safeReturnPath(returnTo, locale);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(undefined);
    setNotEnabled(false);

    const form = e.currentTarget;
    const value = (name: string): string => {
      const el = form.elements.namedItem(name) as HTMLInputElement;
      return el ? String(el.value) : "";
    };

    let res: PatientAuthResult;
    try {
      // Trim accidental surrounding whitespace from autofill or copy/paste.
      // Never trim or otherwise alter the password.
      res = await loginPatient(value("email").trim(), value("password"));
    } catch {
      setSubmitting(false);
      setError(t("login.errorGeneric"));
      return;
    }

    if (res.success) {
      // Resume the interrupted booking, otherwise open the localized account.
      router.replace(back ?? h(locale, "/compte"));
      return;
    }
    if (res.type === "not-enabled") {
      setNotEnabled(true);
      setSubmitting(false);
      return;
    }
    if (res.type === "unauthenticated") {
      setError(t("login.invalidCredentials"));
      setSubmitting(false);
      return;
    }
    setError(t("login.errorGeneric"));
    setSubmitting(false);
  };

  const inputClass =
    "w-full h-12 rounded-xl border border-[#0B1220]/[0.08] bg-white px-4 text-sm text-[#0B1220] placeholder-[#0B1220]/25 outline-none transition-all duration-200 focus:border-[#B88A5A]/40 focus:shadow-[0_0_0_3px_rgba(184,138,90,0.08)]";

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F4]">
      <main className="flex-1 flex flex-col px-6 pt-28 pb-24 sm:pt-32">
        <div className="mx-auto w-full max-w-[400px] flex-1 flex flex-col justify-center">
          <div className="text-center">
            <Link href={h(locale, "/")} className="inline-block" aria-label="Wenaya">
              <Logo />
            </Link>

            <p className="mt-8 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B88A5A]">
              {t("login.eyebrow")}
            </p>

            <h1 className="mt-3 heading-serif text-[#0B1220] text-[clamp(1.75rem,4vw,2.25rem)] leading-[1.15]">
              {t("login.heading")}
            </h1>

            <p className="mt-3 text-sm text-[#2B2F36]/55 leading-relaxed">
              {t("login.subtitle")}
            </p>
          </div>

          <form className="mt-9 space-y-4 text-left" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium tracking-wide text-[#0B1220]/60 mb-1.5"
              >
                {t("login.email")}
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t("login.emailPlaceholder")}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-medium tracking-wide text-[#0B1220]/60 mb-1.5"
              >
                {t("login.password")}
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder={t("login.passwordPlaceholder")}
                  required
                  className={`${inputClass} pr-14 [&::-ms-reveal]:hidden`}
                />
                <button
                  type="button"
                  aria-controls="login-password"
                  aria-label={t(passwordVisible ? "login.hidePassword" : "login.showPassword")}
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  className="absolute inset-y-0 right-0.5 my-auto grid size-11 place-items-center rounded-lg text-[#0B1220]/65 hover:text-[#0B1220] focus-visible:outline-2 focus-visible:outline-[#9A7242]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                    {passwordVisible && <path d="m3 3 18 18" />}
                  </svg>
                </button>
              </div>
            </div>

            {error && (
              <p className="text-center text-xs text-[#B0413E] leading-relaxed" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-xl text-white text-sm font-semibold disabled:opacity-45 transition-opacity hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #B88A5A 0%, #9A7242 100%)",
              }}
            >
              {t("login.continue")}
            </button>

            {notEnabled && (
              <p className="text-center text-xs text-[#0B1220]/40 leading-relaxed">
                {t("login.unavailable")}
              </p>
            )}
          </form>

          <div className="mt-8 pt-7 border-t border-[#0B1220]/[0.06] text-center">
            <p className="text-sm text-[#2B2F36]/55">{t("login.noAccount")}</p>
            <Link
              href={withReturnTo(h(locale, "/signup"), returnTo, locale)}
              className="inline-block mt-2 text-sm font-semibold text-[#B88A5A] underline underline-offset-4 decoration-[#B88A5A]/40 hover:decoration-[#B88A5A] transition-colors"
            >
              {t("login.createAccount")}
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-x-4 text-[11px] text-[#2B2F36]/45">
            <Link href={h(locale, "/terms-and-conditions")} className="hover:text-[#0B1220] transition-colors">
              {t("login.terms")}
            </Link>
            <span className="w-1 h-1 rounded-full bg-[#B88A5A]" aria-hidden="true" />
            <Link href={h(locale, "/privacy-policy")} className="hover:text-[#0B1220] transition-colors">
              {t("login.privacy")}
            </Link>
          </div>

          <p className="mt-6 text-center text-[11px] text-[#2B2F36]/35">
            {t("login.footer")}
          </p>
        </div>
      </main>
    </div>
  );
}
