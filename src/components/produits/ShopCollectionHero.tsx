"use client";

import { m, useReducedMotion } from "framer-motion";
import { preload } from "react-dom";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import { shopEase } from "@/components/shop/ShopDialog";
import { HERO_PLAYBACK_VISIBILITY, prefersShopPoster } from "@/lib/products/hero-playback";

export const SHOP_COLLECTION_ID = "shop-collection";

const POSTER = "/videos/shop-hero/wenaya-teal.webp";

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

export default function ShopCollectionHero() {
  const { t } = useLocale();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const togglePlayback = useRef<(() => void) | null>(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [posterOnly, setPosterOnly] = useState(false);

  preload(POSTER, { as: "image", fetchPriority: "high" });

  useEffect(() => {
    const root = section.current;
    const video = media.current;
    if (!root || !video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    let inView = false;
    let ready = false;
    let requested = false;
    let pausedByUser = false;
    let hasSources = false;
    let timer: number | undefined;
    let idle: number | undefined;

    function sync() {
      if (!video) return;
      const still = posterOnlyForPreferences();
      setPosterOnly(still);
      setMotionEnabled(!still && !pausedByUser);

      const canPlay = (ready || requested) && !still && !pausedByUser &&
        inView && document.visibilityState === "visible";
      video.autoplay = canPlay;
      if (!canPlay) {
        video.pause();
        return;
      }

      if (!hasSources) {
        for (const source of video.querySelectorAll<HTMLSourceElement>("source[data-src]")) {
          if (source.dataset.src) source.src = source.dataset.src;
        }
        hasSources = true;
        video.load();
      }
      if (video.paused) void video.play().catch(() => undefined);
    }

    togglePlayback.current = () => {
      if (!pausedByUser && !posterOnlyForPreferences()) {
        pausedByUser = true;
        requested = false;
      } else {
        pausedByUser = false;
        requested = true;
      }
      sync();
    };

    function posterOnlyForPreferences() {
      return !requested && prefersShopPoster(motion.matches, connection?.saveData, connection?.effectiveType);
    }

    function enable() {
      ready = true;
      sync();
    }
    function defer() {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(enable, { timeout: 1250 });
      else timer = window.setTimeout(enable, 280);
    }
    if (document.readyState === "complete") defer();
    else window.addEventListener("load", defer, { once: true });

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= HERO_PLAYBACK_VISIBILITY;
      sync();
    }, { threshold: HERO_PLAYBACK_VISIBILITY });
    observer.observe(root);
    motion.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("load", defer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
      togglePlayback.current = null;
      video.pause();
    };
  }, []);

  useEffect(() => {
    const root = section.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || motion.matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled || motion.matches || root.getBoundingClientRect().bottom <= 0) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.from(root.querySelectorAll("[data-film-copy]"), {
          y: 14, opacity: 0.72, duration: 0.7, stagger: 0.09, ease: "power3.out", clearProps: "opacity,transform",
        });
        const edge = root.querySelector("[data-film-edge]");
        if (edge) gsap.to(edge, {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top -38%", end: "bottom top", scrub: 0.35 },
        });
        gsap.to(root.querySelector("[data-film-body]"), {
          y: -28,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.35 },
        });
      }, root);
      revert = () => context.revert();
    }).catch(() => undefined);

    const onMotionChange = () => { if (motion.matches) revert?.(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      cancelled = true;
      motion.removeEventListener("change", onMotionChange);
      revert?.();
    };
  }, []);

  function explore(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = document.getElementById(SHOP_COLLECTION_ID);
    if (!destination) return;
    event.preventDefault();
    if (window.location.hash !== `#${SHOP_COLLECTION_ID}`) window.history.pushState(null, "", `#${SHOP_COLLECTION_ID}`);
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  return (
    <>
    <section
      ref={section}
      data-shop-hero
      data-section-bg="dark"
      aria-labelledby="shop-hero-heading"
      className="relative isolate grid min-h-svh items-center overflow-hidden bg-deep-navy text-ivory"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-[position:60%_center]" style={{ backgroundImage: `url("${POSTER}")` }} />
      <video
        id="shop-hero-video"
        ref={media}
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        preload="none"
        poster={POSTER}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-[60%_center] ${posterOnly ? "opacity-0" : ""}`}
      >
        <source data-src="/videos/shop-hero/wenaya-teal.webm" type="video/webm" />
        <source data-src="/videos/shop-hero/wenaya-teal.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0b1220a6_0%,transparent_24%),linear-gradient(90deg,#0b1220ed_0%,#0b1220a8_53%,#0b122014_100%),linear-gradient(0deg,#0b1220a0_0%,transparent_28%)]" />
      <div data-film-edge aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-warm-sand to-transparent opacity-0" />

      <div data-film-body className="relative mx-auto w-full max-w-[79rem] px-5 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[calc(7rem+env(safe-area-inset-top))] sm:px-10 lg:px-12">
        <p data-film-copy className="mb-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-ivory sm:mb-7 sm:text-xs">
          <span aria-hidden="true" className="h-px w-8 bg-bronze" />
          {t("produits.collection.eyebrow")}
        </p>
        <h1 id="shop-hero-heading" className="max-w-[680px] font-heading text-[clamp(2.2rem,4vw,3.9rem)] leading-[1.08] font-medium tracking-[-0.02em]">
          <span data-film-copy className="block">{t("produits.collection.headingFirst")}</span>
          <span data-film-copy className="block text-bronze">{t("produits.collection.headingSecond")}</span>
        </h1>
        <p data-film-copy className="mt-5 max-w-[560px] text-[clamp(0.93rem,1.4vw,1.05rem)] leading-[1.78] text-ivory">
          {t("produits.collection.subtitle")}
        </p>
        <div data-film-copy className="mt-7 sm:mt-9">
          <m.a
            href={`#${SHOP_COLLECTION_ID}`}
            onClick={explore}
            tabIndex={0}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.14, ease: shopEase }}
            className="group inline-flex min-h-12 items-center gap-5 rounded-full bg-bronze px-6 text-[13.5px] font-semibold text-deep-navy transition-colors hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory motion-reduce:transition-none sm:px-7"
          >
            {t("produits.collection.cta")}
            <svg aria-hidden="true" width="15" height="17" viewBox="0 0 18 20" fill="none" className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"><path d="M9 2v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.5" /></svg>
          </m.a>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] flex justify-center">
        <span className="h-9 w-px bg-ivory/30"><span className="block h-3 w-px bg-ivory motion-safe:animate-[shop-scroll-cue_1s_ease-out_3]" /></span>
      </div>
    </section>
    <div data-section-bg="light" className="bg-[#F2EFE9] px-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl justify-end">
        <button
          type="button"
          aria-controls="shop-hero-video"
          onClick={() => togglePlayback.current?.()}
          aria-label={t(motionEnabled ? "produits.collection.pauseVideo" : "produits.collection.playVideo")}
          title={t(motionEnabled ? "produits.collection.pauseVideo" : "produits.collection.playVideo")}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-medium text-graphite hover:bg-deep-navy/5 focus-visible:outline-2 focus-visible:outline-deep-navy"
        >
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
            {motionEnabled ? <path d="M5 4h3v12H5zm7 0h3v12h-3z" /> : <path d="M6 3.8v12.4L16 10z" />}
          </svg>
          {t("produits.collection.motion")}
        </button>
      </div>
    </div>
    </>
  );
}
