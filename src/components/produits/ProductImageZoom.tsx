"use client";

import { useId, useState } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import ShopDialog from "@/components/shop/ShopDialog";
import ShopImage from "@/components/shop/ShopImage";
import type { ProductImage } from "@/types/product";

export default function ProductImageZoom({ image, alt, onClose }: {
  image: ProductImage;
  alt: string;
  onClose: () => void;
}) {
  const { t } = useLocale();
  const title = useId();
  const [zoomed, setZoomed] = useState(false);

  return (
    <ShopDialog titleId={title} onClose={onClose}>
      {(close) => (
        <>
          <header className="flex items-center justify-between gap-2 border-b border-[#ded4c6] p-3 sm:px-6">
            <h2 id={title} className="heading-serif min-w-0 truncate text-xl">{alt}</h2>
            <div className="flex shrink-0 gap-2">
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)} className="min-h-11 rounded-full border border-[#d5c6b4] px-3 text-sm">{t(zoomed ? "produits.zoomOut" : "produits.zoomIn")}</button>
              <button type="button" aria-label={t("produits.closeDialog")} onClick={close} className="size-11 rounded-full border border-[#d5c6b4] text-xl">×</button>
            </div>
          </header>
          <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-[#eee5d8]" data-lenis-prevent tabIndex={zoomed ? 0 : undefined} role="region" aria-label={t("produits.gallery")}>
            <div className={`relative ${zoomed ? "h-[200%] w-[200%]" : "h-full w-full"}`}>
              <ShopImage src={image.src} alt={image.alt || alt} fill sizes={zoomed ? "200vw" : "95vw"} className={image.kind === "infographic" ? "object-contain object-top" : "object-contain"} />
            </div>
          </div>
        </>
      )}
    </ShopDialog>
  );
}
