"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { useLocale } from "@/contexts/LanguageContext";

export default function ShopImage({ src, alt, onError, ...props }: ImageProps) {
  const [failed, setFailed] = useState<ImageProps["src"] | null>(null);
  const { t } = useLocale();

  if (!src || failed === src) {
    return (
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center text-[11px] text-[#514d47]">
        <svg aria-hidden="true" width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M3.5 5h17v14h-17zM4 16l4-4 3.5 3.5 3.5-5 5 6" />
        </svg>
        <span>{t("produits.mediaUnavailable")}</span>
      </span>
    );
  }
  return <Image {...props} src={src} alt={alt} onError={(event) => { setFailed(src); onError?.(event); }} />;
}
