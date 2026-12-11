"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import { shopEase } from "@/components/shop/ShopDialog";
import ShopImage from "@/components/shop/ShopImage";
import type { ProductImage } from "@/types/product";

const ImageZoom = dynamic(() => import("./ProductImageZoom"));

export default function ProductImageGallery({ images, alt }: {
  images: ProductImage[];
  alt: string;
  locale?: "fr" | "en";
}) {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const index = Math.min(selected, Math.max(0, images.length - 1));
  const active = images[index];
  const multiple = images.length > 1;

  function goTo(next: number) {
    setSelected(Math.max(0, Math.min(images.length - 1, next)));
  }

  const canZoom = Boolean(active?.src && !failed.has(active.src));
  const stage = (
    <AnimatePresence initial={false}>
      <m.span
        key={active?.src || "empty"}
        className="absolute inset-[1.5%]"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.22, ease: shopEase }}
      >
        <ShopImage
          src={active?.src || ""}
          alt={active?.alt || alt}
          fill
          preload={index === 0}
          sizes="(max-width: 767px) 87vw, (max-width: 1023px) 48vw, 512px"
          className="object-contain"
          onError={() => { if (active?.src) setFailed((current) => new Set(current).add(active.src)); }}
        />
      </m.span>
    </AnimatePresence>
  );

  return (
    <section className="min-w-0" aria-label={t("produits.gallery")} onKeyDown={(event) => {
      if (!multiple || zoom || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      goTo(index + (event.key === "ArrowRight" ? 1 : -1));
    }}>
      <div data-media-kind={active?.kind ?? "photo"} className="relative aspect-[5/7] overflow-hidden bg-[#e8e1d6]">
        {canZoom ? (
          <button
            type="button"
            className="absolute inset-0 w-full touch-pan-y cursor-zoom-in"
            aria-label={t("produits.openZoom")}
            aria-haspopup="dialog"
            onPointerDown={(event) => { start.current = event.clientX; swiped.current = false; }}
            onPointerCancel={() => { start.current = null; }}
            onPointerUp={(event) => {
              if (start.current === null) return;
              const distance = event.clientX - start.current;
              start.current = null;
              if (!multiple || Math.abs(distance) < 40) return;
              swiped.current = true;
              goTo(index + (distance < 0 ? 1 : -1));
            }}
            onClick={(event) => {
              if (event.detail === 0 || !swiped.current) setZoom(true);
              swiped.current = false;
            }}
          >
            {stage}
            <span aria-hidden="true" className="absolute bottom-3 right-3 inline-flex min-h-10 items-center gap-1.5 bg-[#faf7f1] px-3 text-xs font-medium text-[#0B1220]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10" cy="10" r="5.5" /><path d="m14 14 5 5m-9-12v6m-3-3h6" /></svg>
              {t(active?.kind === "infographic" ? "produits.infographicZoom" : "produits.zoomLabel")}
            </span>
          </button>
        ) : stage}
        {multiple && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            <button type="button" disabled={index === 0} onClick={() => goTo(index - 1)} aria-label={t("produits.previousImage")} className="pointer-events-auto size-11 rounded-full bg-[#faf7f1] text-xl disabled:invisible">‹</button>
            <button type="button" disabled={index === images.length - 1} onClick={() => goTo(index + 1)} aria-label={t("produits.nextImage")} className="pointer-events-auto size-11 rounded-full bg-[#faf7f1] text-xl disabled:invisible">›</button>
          </div>
        )}
      </div>
      {multiple && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1" aria-label={t("produits.gallery")}>
          {images.map((image, i) => (
            <button key={image.src} type="button" onClick={() => goTo(i)} aria-current={i === index ? "true" : undefined} aria-label={`${t("produits.gallery")} ${i + 1} / ${images.length}`} className={`relative size-16 shrink-0 overflow-hidden rounded-xl border bg-[#f6eee1] ${i === index ? "border-[#765536] ring-1 ring-[#765536]" : "border-[#ded4c6]"}`}>
              <ShopImage src={image.src} alt="" fill sizes="64px" className="object-contain p-1" />
            </button>
          ))}
          <span className="sr-only" aria-live="polite">{index + 1} / {images.length}</span>
        </div>
      )}
      {zoom && active && <ImageZoom image={active} alt={alt} onClose={() => setZoom(false)} />}
    </section>
  );
}
