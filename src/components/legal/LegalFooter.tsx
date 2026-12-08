import type { HrefLocale } from "@/lib/href";
import DataProtectionNotice from "./DataProtectionNotice";

export default function LegalFooter({ locale }: { locale: HrefLocale }) {
  return (
    <footer className="bg-[#F2EFE9] px-6 py-6 text-[#0B1220]/80">
      <div className="mx-auto max-w-7xl">
        <DataProtectionNotice locale={locale} />
      </div>
    </footer>
  );
}
