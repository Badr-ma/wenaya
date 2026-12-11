"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useLocale } from "@/contexts/LanguageContext";
import { SHOP_COMING_SOON } from "@/lib/products/shop-launch";

const CartDrawer = dynamic(() => import("./CartDrawer"));

export default function ShopCartButton() {
  const { t } = useLocale();
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  if (SHOP_COMING_SOON) return null;

  return (
    <>
      <button type="button" aria-haspopup="dialog" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#cfc0ad] bg-[#faf7f1] px-4 text-sm font-medium text-[#0B1220] hover:border-[#765536]" onClick={() => setOpen(true)}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 1 1 6 0v3" />
        </svg>
        {t("panier.title")} <span className="tabular-nums">({totalItems})</span>
      </button>
      {open && <CartDrawer onClose={() => setOpen(false)} />}
    </>
  );
}
