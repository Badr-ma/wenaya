"use client";

import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { useCart } from "@/contexts/CartContext";
import { useLocale } from "@/contexts/LanguageContext";
import { formatPrice } from "@/lib/format";
import { h } from "@/lib/href";
import ShopDialog from "./ShopDialog";
import ShopImage from "./ShopImage";

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { t, locale } = useLocale();
  const { items, subtotal, increment, decrement, removeItem } = useCart();
  const titleId = useId();
  const reduced = useReducedMotion();

  return (
    <ShopDialog titleId={titleId} side onClose={onClose}>
      {(close) => (
        <>
          <header className="flex items-center justify-between gap-4 border-b border-[#ded4c6] p-5 sm:p-7">
            <h2 id={titleId} className="heading-serif text-3xl">{t("panier.title")}</h2>
            <button type="button" className="grid size-11 place-items-center rounded-full border border-[#d5c6b4] text-xl" onClick={close} aria-label={t("produits.closeDialog")}>×</button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7" data-lenis-prevent>
            {!items.length && <p className="py-8 text-sm text-[#514d47]">{t("panier.empty")}</p>}
            <ul className="divide-y divide-[#ded4c6]">
              {items.map((item) => (
                <li key={item.productSlug} className="flex items-start gap-3 py-5 sm:gap-4">
                  <div className="relative size-[76px] shrink-0 overflow-hidden bg-[#ebe2d4] sm:size-[92px]">
                    <ShopImage src={item.image} alt="" fill sizes="92px" className="object-contain" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                      <p className="min-w-0 break-words font-medium">{item.productName}</p>
                      <p className="shrink-0 text-sm font-semibold tabular-nums" aria-live="polite">{formatPrice(item.unitPrice * item.quantity, item.currency, locale)}</p>
                    </div>
                    <p className="mt-1 text-xs tabular-nums text-[#685d51]">{formatPrice(item.unitPrice, item.currency, locale)} {t("panier.perUnit")}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2">
                      <div className="inline-flex items-center rounded-full border border-[#d5c6b4]" role="group" aria-label={`${t("panier.quantity")}: ${item.productName}`}>
                        <button type="button" className="size-11 rounded-full disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#765536]" disabled={item.quantity <= 1} onClick={() => decrement(item.productSlug)} aria-label={t("produits.detail.decreaseQuantity")}>−</button>
                        <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">
                          <m.span key={item.quantity} className="inline-block" initial={reduced ? false : { opacity: 0.45, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.15 }}>{item.quantity}</m.span>
                        </span>
                        <button type="button" className="size-11 rounded-full focus-visible:outline-2 focus-visible:outline-[#765536]" onClick={() => increment(item.productSlug)} aria-label={t("produits.detail.increaseQuantity")}>+</button>
                      </div>
                      <button type="button" className="min-h-11 px-2 text-xs text-[#685d51] underline underline-offset-4 hover:text-[#0B1220] focus-visible:outline-2 focus-visible:outline-[#765536]" onClick={() => removeItem(item.productSlug)} aria-label={`${t("panier.remove")}: ${item.productName}`}>{t("panier.remove")}</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <footer className="space-y-3 border-t border-[#ded4c6] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7">
            {items.length > 0 && (
              <>
                <div className="flex justify-between gap-4 font-semibold" aria-live="polite"><span>{t("panier.subtotal")}</span><span>{formatPrice(subtotal, items[0].currency, locale)}</span></div>
                <p className="text-xs leading-relaxed text-[#685d51]">{t("produits.codShort")}</p>
                <Link onClick={onClose} href={h(locale, "/checkout")} className="flex min-h-12 items-center justify-center bg-[#0B1220] px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765536]">{t("panier.checkout")}</Link>
              </>
            )}
            <Link onClick={onClose} href={h(locale, "/panier")} className="flex min-h-11 items-center justify-center px-4 text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#765536]">{t("produits.detail.viewCart")}</Link>
          </footer>
        </>
      )}
    </ShopDialog>
  );
}
