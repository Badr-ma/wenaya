import Image from "next/image";
import type { HrefLocale } from "@/lib/href";

export default function CndpLogoLink({ locale }: { locale: HrefLocale }) {
  return (
    <a
      href="https://www.cndp.ma/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === "fr" ? "Site officiel de la CNDP (nouvel onglet)" : "Official CNDP website (new tab)"}
      className="inline-flex shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Image
        src="/images/legal/cndp-logo.png"
        alt={locale === "fr" ? "Logo de la CNDP" : "CNDP logo"}
        width={160}
        height={104}
        sizes="(max-width: 767px) 32px, (max-width: 1023px) 36px, 40px"
        className="h-auto w-8 object-contain md:w-9 lg:w-10"
      />
    </a>
  );
}
