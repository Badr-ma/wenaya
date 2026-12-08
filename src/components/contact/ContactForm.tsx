/**
 * Contact Form — the contact form card (previously inline in ContactPage).
 * Reads the `service`, `type`, `subject`, `source`, `journey`, `slot`,
 * `date`, and `time` query params so a group-session booking CTA can prefill
 * and visibly pre-select the activity (and, for live sessions, the chosen
 * slot) the user came from. When rendered with `isBooking` (the nav Réserver
 * CTA target `?type=booking`), the card becomes a booking-request form:
 * identity fields, booking-category select, details field and booking
 * submit/success copy. Slot params are forwarded unchanged on submit.
 *
 * The `requestedSession` prop carries the recognised session title resolved
 * SERVER-side (handles `api-{id}` live-program keys the client cannot know).
 * When the prop is absent, the client falls back to the local editorial
 * resolution so any non-server-wired render keeps today's behaviour. The
 * exact `service` query value is always forwarded unchanged on submit.
 * Wrapped in a Suspense boundary by ContactPage because it uses useSearchParams.
 */
"use client";

import { httpRequest } from "@/lib/http-request";

import RequestPrivacyNotice from "@/components/legal/RequestPrivacyNotice";
import { trackConversion } from "@/lib/analytics";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/contexts/LanguageContext";
import { getGroupSessionForBooking } from "@/lib/group-sessions";

type BookingCategory = { value: string; label: string };

type ContactFormProps = {
  isBooking?: boolean;
  /** Session title resolved server-side (editorial slug OR `api-{id}` live program). */
  requestedSession?: { title: string } | null;
};

function ContactFormInner({ isBooking = false, requestedSession }: ContactFormProps): React.JSX.Element {
  const { t, tRaw, locale } = useLocale();
  const searchParams = useSearchParams();
  const service = searchParams.get("service");
  const type = searchParams.get("type");
  const subject = searchParams.get("subject");
  const urlSource = searchParams.get("source");
  const journey = searchParams.get("journey");
  const slotId = searchParams.get("slot");
  const slotDate = searchParams.get("date");
  const slotTime = searchParams.get("time");
  const hasSlot = Boolean(slotId && slotDate && slotTime);
  const isRecruitment = subject === "recrutement" || subject === "recruitment";
  const isAssessment = isBooking && subject === "bilans";
  // The server passes the recognised session title (editorial slug OR `api-{id}`
  // live program). When the prop is absent we fall back to the local editorial
  // resolution so any other render path keeps today's behaviour.
  const requestedSessionTitle =
    requestedSession?.title ??
    (service ? getGroupSessionForBooking(service, locale)?.title : undefined);
  const slotLine = hasSlot
    ? `\n${t("contact.slotNotice")} ${formatSlotDate(slotDate, locale)} — ${slotTime}.`
    : "";
  const bookingCategories = isBooking
    ? tRaw<BookingCategory[]>("contact.bookingCategories")
    : [];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingCategory, setBookingCategory] = useState(
    isBooking && requestedSessionTitle ? "group-session" : isAssessment ? "assessment" : "",
  );
  const [message, setMessage] = useState(
    requestedSessionTitle ? `${t("contact.sessionPrefill")} ${requestedSessionTitle}.${slotLine}`
    : isAssessment ? t("contact.assessmentPrefill")
    : isRecruitment ? t("contact.recruitmentPrefill")
    : "",
  );
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!firstName || !lastName || !email || (isBooking && (!bookingCategory || !phone))) {
      setError(t("contact.errorRequired"));
      return;
    }
    setLoading(true);
    try {
const res = await httpRequest("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          message,
          bookingCategory: isBooking ? bookingCategory : undefined,
          source: urlSource ?? (isBooking ? "nav-booking" : isRecruitment ? "recrutement" : "contact"),
          journey: journey ?? undefined,
          service: service ?? undefined,
          type: isBooking ? "booking" : (type ?? undefined),
          subject: subject ?? undefined,
          slot: slotId ?? undefined,
          slotDate: slotDate ?? undefined,
          slotTime: slotTime ?? undefined,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (!res.ok || data?.success !== true) throw new Error(t("contact.errorGeneric"));
      setSubmitted(true);
      trackConversion(isBooking ? "booking_request_received" : "contact_request_received");
    } catch {
      setError(t("contact.errorGeneric"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/60 rounded-2xl p-6 sm:p-8 border border-[#0B1220]/[0.06]">
      <h2 className="text-[#0B1220] font-heading font-semibold text-lg mb-6">{isBooking ? t("contact.bookingFormTitle") : t("contact.formTitle")}</h2>

      {submitted ? (
        <div className="text-center py-12" role="status">
          <div className="w-14 h-14 rounded-full bg-[#B88A5A]/10 flex items-center justify-center mx-auto mb-5">
            <svg className="w-7 h-7 text-[#B88A5A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-[#0B1220] font-heading font-semibold text-lg mb-2">{t("contact.successTitle")}</h3>
          <p className="text-[#2B2F36]/50 text-sm">{isBooking ? t("contact.bookingSuccessMsg") : t("contact.successMsg")}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {requestedSessionTitle && (
            <div
              className="flex items-start gap-3 rounded-xl border px-4 py-3"
              style={{ background: "#B88A5A0D", borderColor: "#B88A5A30" }}
            >
              <span
                className="mt-0.5 w-1.5 h-1.5 shrink-0 rounded-full"
                style={{ background: "linear-gradient(135deg, #B88A5A 0%, #9A7242 100%)" }}
              />
              <p className="text-[#0B1220]/70 text-xs leading-relaxed">
                <span className="font-semibold text-[#0B1220]">{t("contact.sessionNotice")} :</span>{" "}
                {requestedSessionTitle}
              </p>
            </div>
          )}

          {hasSlot && (
            <div
              className="flex items-start gap-3 rounded-xl border px-4 py-3"
              style={{ background: "#B88A5A0D", borderColor: "#B88A5A30" }}
            >
              <span
                className="mt-0.5 w-1.5 h-1.5 shrink-0 rounded-full"
                style={{ background: "linear-gradient(135deg, #B88A5A 0%, #9A7242 100%)" }}
              />
              <p className="text-[#0B1220]/70 text-xs leading-relaxed">
                <span className="font-semibold text-[#0B1220]">{t("contact.slotNotice")}</span>{" "}
                {formatSlotDate(slotDate, locale)} — {slotTime}
              </p>
            </div>
          )}

          {isRecruitment && !requestedSessionTitle && (
            <div
              className="flex items-start gap-3 rounded-xl border px-4 py-3"
              style={{ background: "#B88A5A0D", borderColor: "#B88A5A30" }}
            >
              <span
                className="mt-0.5 w-1.5 h-1.5 shrink-0 rounded-full"
                style={{ background: "linear-gradient(135deg, #B88A5A 0%, #9A7242 100%)" }}
              />
              <p className="text-[#0B1220]/70 text-xs leading-relaxed">
                <span className="font-semibold text-[#0B1220]">
                  {t("contact.recruitmentLabel")}
                </span>{" "}
                — {t("contact.recruitmentJoin")}
              </p>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <Input id="contact-firstname" label={t("contact.prenom")} placeholder={t("contact.prenomPlaceholder")} value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            <Input id="contact-lastname" label={t("contact.nom")} placeholder={t("contact.nomPlaceholder")} value={lastName} onChange={(e) => setLastName(e.target.value)} required />
          </div>
          <Input id="contact-email" label={t("contact.emailForm")} type="email" placeholder={t("contact.emailPlaceholder")} value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input id="contact-phone" label={t("contact.telephoneForm")} type="tel" placeholder={t("contact.telPlaceholder")} value={phone} onChange={(e) => setPhone(e.target.value)} required={isBooking} />
          {isBooking && (
            <div>
              <label htmlFor="contact-booking-category" className="block text-[#0B1220]/60 text-xs font-medium tracking-wide mb-1.5">
                {t("contact.bookingCategory")}
              </label>
              <div className="relative">
                <select
                  id="contact-booking-category"
                  name="bookingCategory"
                  value={bookingCategory}
                  onChange={(e) => setBookingCategory(e.target.value)}
                  required
                  aria-required="true"
                  className={`w-full appearance-none bg-white/80 border border-[#0B1220]/[0.08] rounded-xl px-4 py-3 pr-10 text-sm outline-none transition-all duration-200 focus:border-[#B88A5A]/40 focus:bg-white focus:shadow-[0_0_0_3px_rgba(184,138,90,0.08)] ${bookingCategory === "" ? "text-[#0B1220]/25" : "text-[#0B1220]"}`}
                >
                  <option value="" disabled>{t("contact.bookingCategoryPlaceholder")}</option>
                  {bookingCategories.map((cat) => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0B1220]/40"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>
          )}
          <div>
            <label htmlFor="contact-message" className="block text-[#0B1220]/60 text-xs font-medium tracking-wide mb-1.5">{isBooking ? t("contact.bookingDetails") : t("contact.message")}</label>
            <textarea id="contact-message" rows={4} placeholder={isBooking ? t("contact.bookingDetailsPlaceholder") : t("contact.messagePlaceholder")} value={message} onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-[#0B1220]/[0.08] bg-white/80 px-4 py-3 text-sm text-[#0B1220] placeholder-[#0B1220]/25 outline-none transition-all duration-200 focus:border-[#B88A5A]/40 focus:bg-white focus:shadow-[0_0_0_3px_rgba(184,138,90,0.08)] resize-none"
            />
          </div>
          {error && <p className="text-red-500/80 text-xs text-center" role="alert">{error}</p>}
          <RequestPrivacyNotice locale={locale} purpose="contact" />
          <button type="submit" disabled={loading}
            className="w-full h-11 rounded-xl text-white text-sm font-semibold transition-all duration-300 hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #B88A5A 0%, #9A7242 100%)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.14) inset, 0 4px 16px rgba(184,138,90,0.28)",
            }}
          >
            {loading ? t("contact.sending") : isBooking ? t("contact.bookingSubmit") : t("contact.envoyer")}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactForm({ isBooking = false, requestedSession }: ContactFormProps): React.JSX.Element {
  return (
    <Suspense fallback={<div className="bg-white/60 rounded-2xl p-6 sm:p-8 border border-[#0B1220]/[0.06] min-h-[480px]" />}>
      <ContactFormInner isBooking={isBooking} requestedSession={requestedSession} />
    </Suspense>
  );
}

function Input({ id, label, type = "text", placeholder, value, onChange, required }: { id: string; label: string; type?: string; placeholder: string; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[#0B1220]/60 text-xs font-medium tracking-wide mb-1.5">{label}</label>
      <input id={id} type={type} placeholder={placeholder} value={value} onChange={onChange} required={required} aria-required={required}
        className="w-full rounded-xl border border-[#0B1220]/[0.08] bg-white/80 px-4 py-3 text-sm text-[#0B1220] placeholder-[#0B1220]/25 outline-none transition-all duration-200 focus:border-[#B88A5A]/40 focus:bg-white focus:shadow-[0_0_0_3px_rgba(184,138,90,0.08)]"
      />
    </div>
  );
}

/** ISO date (YYYY-MM-DD) → short weekday+date in the page locale (UTC-safe); raw fallback. */
function formatSlotDate(
  isoDate: string | null,
  locale: "fr" | "en" | string
): string {
  if (!isoDate) return "";
  try {
    const date = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return isoDate;
    return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }).format(date);
  } catch {
    return isoDate;
  }
}
