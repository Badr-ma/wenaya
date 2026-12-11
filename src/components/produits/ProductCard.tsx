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
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [secondaryLoaded, setSecondaryLoaded] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const primary = product.images[0];
  const image = primary?.src || product.thumbnail || "";
  const secondary = product.images.slice(1).find((candidate) => candidate.verifiedForGallery);
  const canQuickAdd = !SHOP_COMING_SOON && product.availability === "in_stock" && product.price != null;
  const canBuy = product.price != null && product.availability !== "out_of_stock";
  const currency = product.currency || "MAD";
  const sizes = "(max-width: 767px) 47vw, (max-width: 1023px) 45vw, 390px";
  const quickAddLabel = t(added ? "produits.detail.addedToCart" : "produits.quickAdd");
  const buyNowLabel = t("produits.detail.buyNow");

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function quickAdd() {
    if (!canQuickAdd || product.price == null) return;
    addItem({ productSlug: product.slug, productName: product.name, image, unitPrice: product.price, currency });
    if (timer.current) clearTimeout(timer.current);
    setAdded(true);
    timer.current = setTimeout(() => setAdded(false), 2200);
  }

  function buyNow() {
    if (!hydrated || !canBuy || checkoutPending || product.price == null) return;
    addItem({ productSlug: product.slug, productName: product.name, image, unitPrice: product.price, currency }, 1);
    startCheckout(() => router.push(h(locale, "/checkout")));
  }

  return (
    <m.article onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)} className="group/card relative flex h-full min-w-0 flex-col pb-1">
      <Link href={h(locale, `/produits/${product.slug}`)} className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#765536]">
        <div className="relative aspect-[5/7] overflow-hidden bg-[#e8e1d6]">
          <m.div className="absolute inset-[1.5%]" animate={{ scale: hovered && !reduced ? 1.018 : 1 }} transition={{ duration: reduced ? 0 : 0.24, ease: shopEase }}>
            <ShopImage src={image} alt="" fill sizes={sizes} preload={priority} className="object-contain" />
            {secondary && (hovered || secondaryLoaded) && (
              <m.div className="absolute inset-0 bg-[#e9e0d2]" initial={false} animate={{ opacity: hovered && secondaryLoaded ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }}>
                <ShopImage src={secondary.src} alt="" fill sizes={sizes} className="object-contain" onLoad={() => setSecondaryLoaded(true)} />
              </m.div>
            )}
          </m.div>
          {product.availability === "out_of_stock" && <span className="absolute left-2 top-2 bg-[#faf7f1] px-2 py-1 text-xs text-[#593f30] sm:left-3 sm:top-3">{t("produits.detail.availability.out_of_stock")}</span>}
        </div>

        <div className="flex flex-1 flex-col pt-3 sm:pt-4">
          <h2 className="heading-serif line-clamp-2 min-h-[2.24em] break-words text-[clamp(1rem,2.3vw,1.55rem)] leading-[1.12] text-[#0B1220]">{product.name}</h2>
          <div className="min-h-[2.8em] text-xs leading-[1.4] text-[#5e574d] sm:text-sm">
            {product.description && <p className="line-clamp-2">{product.description}</p>}
          </div>
          {product.rating != null && Boolean(product.reviewCount) && <div className="mt-1"><ProductRating rating={product.rating} /></div>}
          {product.price != null && <p className="mt-auto pt-2 text-sm font-semibold tabular-nums text-[#0B1220] sm:text-base">{formatPrice(product.price, currency, locale)}</p>}
        </div>
      </Link>

      <m.button
        type="button"
        onClick={buyNow}
        disabled={!canBuy || !hydrated || checkoutPending}
        aria-label={`${buyNowLabel} · ${product.name}`}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        transition={{ duration: reduced ? 0 : 0.12, ease: shopEase }}
        className="mt-3 min-h-11 w-full rounded-full bg-bronze px-3 text-sm font-semibold text-deep-navy motion-safe:transition-colors enabled:hover:bg-deep-navy enabled:hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy disabled:cursor-not-allowed disabled:opacity-50"
      >
        {buyNowLabel}
      </m.button>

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
