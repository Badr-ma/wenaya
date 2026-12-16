"use client";

import { m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import type { Product } from "@/types/product";
import { useLocale } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/format";
import { h } from "@/lib/href";
import { SHOP_COMING_SOON } from "@/lib/products/shop-launch";
import ShopImage from "@/components/shop/ShopImage";
import { shopEase } from "@/components/shop/ShopDialog";
import ProductRating from "./ProductRating";

function cardDescription(product: Product) {
  const short = product.shortDescription?.trim();
  if (short) return short;

  const description = product.description.replace(/\s+/g, " ").trim();
  if (description.length <= 115) return description;
  const firstSentence = description.split(/(?<=[.!?])\s+/)[0];
  if (firstSentence.length <= 115) return firstSentence;
  const excerpt = description.slice(0, 115).replace(/\s+\S*$/, "").trimEnd();
  return excerpt ? `${excerpt.replace(/[,;:]$/, "")}…` : "";
}

export default function ProductCard({ product, priority = false }: {
  product: Product;
  locale?: string;
  variant?: "default" | "compact";
  priority?: boolean;
}) {
  const { locale, t } = useLocale();
  const { addItem, hydrated } = useCart();
  const router = useRouter();
  const [checkoutPending, startCheckout] = useTransition();
  const checkoutLocked = useRef(false);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [secondaryLoaded, setSecondaryLoaded] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const primary = product.images[0];
  const image = primary?.src || product.thumbnail || "";
  const secondary = product.images.slice(1).find((candidate) => candidate.verifiedForGallery);
  const hasPrice = product.price != null && Number.isFinite(product.price) && product.price > 0;
  const canQuickAdd = !SHOP_COMING_SOON && product.availability === "in_stock" && hasPrice;
  const canBuy = hasPrice && product.availability !== "out_of_stock";
  const currency = product.currency || "MAD";
  const sizes = "(max-width: 767px) 47vw, (max-width: 1023px) 45vw, 390px";
  const quickAddLabel = t(added ? "produits.detail.addedToCart" : "produits.quickAdd");
  const buyNowLabel = t("produits.detail.buyNow");
  const description = cardDescription(product);
  const brand = product.brand?.trim();

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => { if (!checkoutPending) checkoutLocked.current = false; }, [checkoutPending]);

  function quickAdd() {
    if (!canQuickAdd || product.price == null) return;
    addItem({ productSlug: product.slug, productName: product.name, image, unitPrice: product.price, currency });
    if (timer.current) clearTimeout(timer.current);
    setAdded(true);
    timer.current = setTimeout(() => setAdded(false), 2200);
  }

  function buyNow() {
    if (!hydrated || !canBuy || checkoutLocked.current || product.price == null) return;
    checkoutLocked.current = true;
    addItem({ productSlug: product.slug, productName: product.name, image, unitPrice: product.price, currency }, 1);
    startCheckout(() => router.push(h(locale, "/checkout")));
  }

  return (
    <m.article onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)} className="group/card relative flex h-full min-w-0 flex-col pb-1">
      <Link href={h(locale, `/produits/${product.slug}`)} className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wenaya-teal">
        <div className="relative aspect-[5/7] overflow-hidden bg-deep-navy/[0.045]">
          <m.div className="absolute inset-[2.5%]" animate={{ scale: hovered && !reduced ? 1.025 : 1 }} transition={{ duration: reduced ? 0 : 0.24, ease: shopEase }}>
            <ShopImage src={image} alt="" fill sizes={sizes} preload={priority} className="object-contain" />
            {secondary && (hovered || secondaryLoaded) && (
              <m.div className="absolute inset-0 bg-warm-sand" initial={false} animate={{ opacity: hovered && secondaryLoaded ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }}>
                <ShopImage src={secondary.src} alt="" fill sizes={sizes} className="object-contain" onLoad={() => setSecondaryLoaded(true)} />
              </m.div>
            )}
          </m.div>
          {product.availability === "out_of_stock" && <span className="absolute left-2 top-2 bg-[#faf7f1] px-2 py-1 text-xs text-[#593f30] sm:left-3 sm:top-3">{t("produits.detail.availability.out_of_stock")}</span>}
        </div>

        <div className="pt-3.5 sm:pt-5">
          {brand && <p className="mb-1 break-words text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-graphite sm:text-[0.6875rem]">{brand}</p>}
          <h2 className="break-words font-heading text-[clamp(1.125rem,2.4vw,1.875rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-deep-navy">{product.name}</h2>
          {description && <p className="mt-2 max-w-[38ch] break-words text-xs leading-[1.55] text-graphite sm:text-sm">{description}</p>}
          {product.rating != null && Boolean(product.reviewCount) && <div className="mt-1"><ProductRating rating={product.rating} /></div>}
        </div>
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-t border-deep-navy/10 pt-1.5 sm:mt-4 sm:pt-2">
        {hasPrice && product.price != null && <p className="text-sm font-semibold tabular-nums text-deep-navy sm:text-base">{formatPrice(product.price, currency, locale)}</p>}
        <m.button
          type="button"
          onClick={buyNow}
          disabled={!canBuy || !hydrated || checkoutPending}
          aria-label={`${buyNowLabel} · ${product.name}`}
          whileTap={reduced ? undefined : { scale: 0.98 }}
          transition={{ duration: reduced ? 0 : 0.12, ease: shopEase }}
          className="group/buy inline-flex min-h-11 shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wenaya-teal disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-bronze px-3 text-xs font-semibold text-deep-navy motion-safe:transition-colors group-enabled/buy:group-hover/buy:bg-deep-navy group-enabled/buy:group-hover/buy:text-ivory sm:text-sm">
            {t("produits.collection.buyShort")}
            <span aria-hidden="true" className="hidden sm:inline">↗</span>
          </span>
        </m.button>
      </div>

      {canQuickAdd && (
        <div className="mt-2.5 [@media(hover:hover)_and_(pointer:fine)]:pointer-events-none [@media(hover:hover)_and_(pointer:fine)]:absolute [@media(hover:hover)_and_(pointer:fine)]:inset-x-0 [@media(hover:hover)_and_(pointer:fine)]:top-0 [@media(hover:hover)_and_(pointer:fine)]:mt-0 [@media(hover:hover)_and_(pointer:fine)]:flex [@media(hover:hover)_and_(pointer:fine)]:aspect-[5/7] [@media(hover:hover)_and_(pointer:fine)]:items-end [@media(hover:hover)_and_(pointer:fine)]:p-2.5">
          <m.button type="button" tabIndex={0} onClick={quickAdd} whileTap={reduced ? undefined : { scale: 0.98 }} transition={{ duration: reduced ? 0 : 0.12, ease: shopEase }} aria-label={`${quickAddLabel} · ${product.name}`} className="shop-quick-add min-h-11 w-full bg-[#0B1220] px-2.5 text-center text-xs font-semibold text-white hover:bg-[#3a342b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#765536]">
            {quickAddLabel}
          </m.button>
          <span className="sr-only" aria-live="polite">{added ? `${product.name} · ${t("produits.detail.addedToCart")}` : ""}</span>
        </div>
      )}
    </m.article>
  );
}
