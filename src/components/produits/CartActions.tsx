"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { h } from "@/lib/href";
import { formatPrice } from "@/lib/format";
import { shopEase } from "@/components/shop/ShopDialog";

interface CartActionsProps {
  productSlug: string;
  productName: string;
  image: string;
  unitPrice?: number;
  currency?: string;
  availability?: "in_stock" | "out_of_stock" | "pre_order" | "limited";
  hasPrice: boolean;
}

export default function CartActions({
  productSlug, productName, image, unitPrice, currency = "MAD", availability, hasPrice,
}: CartActionsProps) {
  const { t, locale } = useLocale();
  const router = useRouter();
  const { addItem } = useCart();
  const reduced = useReducedMotion();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const purchaseControls = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const canAdd = hasPrice && unitPrice != null && availability !== "out_of_stock";
  const price = unitPrice == null ? "" : formatPrice(unitPrice, currency, locale);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    const controls = purchaseControls.current;
    if (!canAdd || !controls || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowSticky(!entry.isIntersecting && entry.boundingClientRect.bottom < 80);
    }, { rootMargin: "-80px 0px 0px 0px" });
    observer.observe(controls);
    return () => observer.disconnect();
  }, [canAdd]);

  function add(buyNow = false) {
    if (!canAdd || unitPrice == null) return;
    addItem({ productSlug, productName, image, unitPrice, currency }, quantity);
    if (buyNow) {
      router.push(h(locale, "/checkout"));
      return;
    }
    if (timer.current) clearTimeout(timer.current);
    setAdded(true);
    timer.current = setTimeout(() => setAdded(false), 3000);
  }

  const action = t(added ? "produits.detail.addedToCart" : "produits.detail.addToCart");
  const primaryClass = "min-h-12 rounded-full bg-[#0B1220] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#393326] disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <div className="border-t border-[#d8cdbf] pt-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {hasPrice && <p className="heading-serif text-[1.8rem] leading-none text-[#0B1220]">{price}</p>}
        {availability && (
          <span className="inline-flex items-center gap-2 py-1.5 text-xs font-medium text-[#514d47]">
            <span aria-hidden="true" className={`size-1.5 rounded-full ${availability === "in_stock" ? "bg-emerald-700" : availability === "out_of_stock" ? "bg-red-700" : "bg-amber-700"}`} />
            {t(`produits.detail.availability.${availability}`)}
          </span>
        )}
      </div>

      {hasPrice && (
        <div ref={purchaseControls} className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 bg-[#e9e0d2]/80 p-3">
          <div className="flex h-12 items-center rounded-full border border-[#b6a28b] bg-[#faf7f1]" role="group" aria-label={t("produits.detail.quantity")}>
            <button type="button" className="size-10 rounded-full disabled:opacity-40" disabled={quantity <= 1} onClick={() => setQuantity((value) => value - 1)} aria-label={t("produits.detail.decreaseQuantity")}>−</button>
            <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
              <AnimatePresence initial={false}>
                <m.span key={quantity} className="inline-block" initial={reduced ? false : { opacity: 0.45, y: 3 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.15 }}>{quantity}</m.span>
              </AnimatePresence>
            </span>
            <button type="button" className="size-10 rounded-full" onClick={() => setQuantity((value) => Math.min(value + 1, Number.MAX_SAFE_INTEGER))} aria-label={t("produits.detail.increaseQuantity")}>+</button>
          </div>
          <m.button type="button" tabIndex={0} className={primaryClass} disabled={!canAdd} onClick={() => add()} whileTap={reduced ? undefined : { scale: 0.98 }} transition={{ duration: reduced ? 0 : 0.12, ease: shopEase }}>{action}</m.button>
          <button type="button" className="col-span-2 min-h-10 px-4 text-sm font-medium underline underline-offset-4 transition-colors hover:text-[#765536] disabled:opacity-50" disabled={!canAdd} onClick={() => add(true)}>{t("produits.detail.buyNow")}</button>
        </div>
      )}

      {canAdd && <p className="mt-1 text-xs leading-relaxed text-[#685d51]">{t("produits.codShort")}</p>}
      <div className="mt-2 min-h-6" aria-live="polite">
        <AnimatePresence initial={false}>
          {added && (
            <m.p className="flex items-center gap-2 text-sm text-emerald-800" initial={reduced ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.18, ease: shopEase }}>
              <span aria-hidden="true">✓</span><Link href={h(locale, "/panier")} className="underline">{t("produits.detail.viewCart")}</Link>
            </m.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence initial={false}>
        {canAdd && showSticky && (
          <m.div
            initial={reduced ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={reduced ? undefined : { y: "100%" }}
            transition={{ duration: reduced ? 0 : 0.24, ease: shopEase }}
            className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#d4c9b9] bg-[#faf7f1] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_25px_#0b122012] md:hidden"
          >
            <p className="min-w-0 truncate font-semibold tabular-nums">{price}</p>
            <button type="button" className={primaryClass} onClick={() => add()}>{action}</button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
