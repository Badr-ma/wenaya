import Link from "next/link";
import { h } from "@/lib/href";
import DataProtectionNotice from "./DataProtectionNotice";

/** Consent is specific to replying to this request; never subscribes the visitor to marketing. */
export default function RequestPrivacyNotice({ locale, purpose }: {
  locale: "fr" | "en";
  purpose: "contact" | "corporate";
}) {
  const fr = locale === "fr";
  const id = `${purpose}-privacy-consent`;
  return (
    <div className="space-y-3 text-[#2B2F36]/75">
      <p id={`${id}-description`} className="text-xs leading-relaxed">
        {fr
          ? "Wenaya utilise vos coordonnées et le contenu de votre demande pour vous répondre et organiser le suivi avec l’équipe concernée. Ne transmettez pas de dossier médical dans ce formulaire."
          : "Wenaya uses your contact details and request to reply and arrange follow-up with the relevant team. Please do not send medical records through this form."}
      </p>
      <label htmlFor={id} className="flex items-start gap-3 text-xs leading-relaxed">
        <input id={id} name="privacyConsent" type="checkbox" required aria-required="true"
          aria-describedby={`${id}-description`}
          className="mt-0.5 size-4 shrink-0 accent-[#9A7242]" />
        <span>
          {fr ? "J’accepte l’utilisation de ces informations pour traiter ma demande et j’ai lu la " : "I agree to this information being used to handle my request and have read the "}
          <Link href={h(locale, "/privacy-policy")} className="underline underline-offset-4">
            {fr ? "politique de confidentialité" : "privacy policy"}
          </Link>.
        </span>
      </label>
      <DataProtectionNotice locale={locale} />
    </div>
  );
}
