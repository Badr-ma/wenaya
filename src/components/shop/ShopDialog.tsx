"use client";

import { m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const shopEase = [0.23, 1, 0.32, 1] as const;

export default function ShopDialog({ titleId, side, sheet, compact, onClose, children }: {
  titleId: string;
  side?: boolean;
  sheet?: boolean;
  compact?: boolean;
  onClose: () => void;
  children: (close: () => void) => ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [closing, setClosing] = useState(false);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const focused = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (focused instanceof HTMLElement && focused.isConnected) focused.focus({ preventScroll: true });
    };
  }, []);

  function close() {
    if (reduced) onClose();
    else setClosing(true);
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
        )).filter((control) => control.getClientRects().length > 0);
        const first = controls.at(0);
        const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first && last) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last && first) {
          event.preventDefault();
          first.focus();
        }
      }}
      className="shop-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-[#0B1220] backdrop:bg-transparent"
    >
      <m.div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0B1220]/55"
        initial={{ opacity: reduced ? 1 : 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={{ duration: reduced ? 0 : 0.22, ease: shopEase }}
        onClick={close}
      />
      <m.div
        initial={reduced ? false : side ? { x: "100%", opacity: 0.85 } : sheet ? { y: 24, opacity: 0 } : { opacity: 0, scale: 0.97 }}
        animate={side ? { x: closing ? "100%" : 0, opacity: closing ? 0.85 : 1 } : sheet ? { y: closing ? 24 : 0, opacity: closing ? 0 : 1 } : { opacity: closing ? 0 : 1, scale: closing ? 0.97 : 1 }}
        transition={{ duration: reduced ? 0 : side && !closing ? 0.32 : 0.23, ease: side ? [0.32, 0.72, 0, 1] : shopEase }}
        onAnimationComplete={() => { if (closing) onClose(); }}
        className={side
          ? "absolute inset-y-0 right-0 flex w-full max-w-[29rem] flex-col bg-[#faf7f1] shadow-2xl"
          : sheet
            ? "absolute inset-x-0 bottom-0 mx-auto flex max-h-[85dvh] max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-ivory shadow-2xl"
            : compact
              ? "absolute inset-x-4 top-1/2 mx-auto flex max-h-[calc(100dvh-2rem)] max-w-lg -translate-y-1/2 flex-col overflow-y-auto overscroll-contain rounded-2xl bg-ivory shadow-xl"
            : "absolute inset-2 flex flex-col overflow-hidden rounded-2xl bg-[#faf7f1] sm:inset-6"}
      >
        {children(close)}
      </m.div>
    </dialog>
  );
}
