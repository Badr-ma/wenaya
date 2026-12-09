import Link from "next/link";
import { getTranslations } from "@/i18n";
import { h, type HrefLocale } from "@/lib/href";
import CndpLogoLink from "./CndpLogoLink";

export default function DataProtectionNotice({
  locale,
  showLogo = true,
  showPrivacyLink = true,
  compact = false,
  className = "",
}: {
  locale: HrefLocale;
  showLogo?: boolean;
  showPrivacyLink?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const { t } = getTranslations(locale);

  return (
    <div className={`flex items-center gap-3 ${className}`} data-cndp-notice>
      {showLogo && <CndpLogoLink locale={locale} />}
      <p className={`min-w-0 leading-relaxed ${compact ? "text-xs text-white/55" : "text-sm"}`}>
        {t("footer.cndpNotice")}
        {showPrivacyLink && (
          <> {" "}
            <Link href={h(locale, "/privacy-policy")} className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2">
              {t("footer.privacyPolicy")}
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
