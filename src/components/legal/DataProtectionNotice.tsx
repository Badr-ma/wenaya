import Link from "next/link";
import { getTranslations } from "@/i18n";
import { h, type HrefLocale } from "@/lib/href";

export default function DataProtectionNotice({ locale }: { locale: HrefLocale }) {
  const { t } = getTranslations(locale);

  return (
    <p className="text-sm leading-relaxed" data-cndp-notice>
      {t("footer.cndpNotice")}{" "}
      <Link href={h(locale, "/privacy-policy")} className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
        {t("footer.privacyPolicy")}
      </Link>
    </p>
  );
}
