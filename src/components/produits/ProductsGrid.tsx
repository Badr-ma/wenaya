/**
 * Products Grid — filterable, searchable product listing for /produits page.
 * Features: multi-select goal/category/topic filters, search, sort, active filter pills,
 * product cards via ProductCard. Syncs state to nav filter bar via custom DOM events.
 */
"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ShopMotion from "@/components/shop/ShopMotion";
import ShopCartButton from "@/components/shop/ShopCartButton";
import { shopEase } from "@/components/shop/ShopDialog";
import { catalogueSortOptions, DEFAULT_CATALOGUE_SORT } from "@/lib/products/catalogue-sort";
import useSWRInfinite from "swr/infinite";
import { ApiReadError, readApiJson } from "@/lib/browser-data";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import { MinimalDropdown } from "./FilterDropdown";
import ProductCard from "./ProductCard";
import ShopCollectionHero, { SHOP_COLLECTION_ID } from "./ShopCollectionHero";
import ActiveFilters from "./ActiveFilters";
import type { ActiveFilter } from "./ActiveFilters";
import EmptyState from "./EmptyState";
import SkeletonCard from "./SkeletonCard";
import type { Product } from "@/types/product";

import type { ProductItem } from "@/lib/products/api-adapter";
import type { CataloguePage } from "@/lib/products/catalogue";

const FALLBACK_GOAL_OPTIONS = ["longevity", "sleep", "stress", "recovery", "skin", "heart", "energy", "brain"];
const FALLBACK_CATEGORY_OPTIONS = ["supplements", "devices", "wearables", "skincare", "programs"];
const FALLBACK_TOPIC_OPTIONS = ["magnesium", "omega-3", "glucose", "collagen", "peptides", "sleep-tracking", "heart-rate", "meditation", "breathwork"];

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

function safeLabel(tRaw: <T>(path: string) => T, path: string, fallback: string): string {
  const value = tRaw<string | undefined>(path);
  return typeof value === "string" ? value : fallback;
}

/** Convert legacy ProductItem to shared Product type for ProductCard */
function toProduct(item: ProductItem): Product {
  const images = item.images?.length ? item.images : item.image ? [item.image] : [];
  return {
    id: item.slug,
    slug: item.slug,
    name: item.title,
    description: item.desc,
    category: item.category,
    goals: item.goals,
    topics: item.topics,
    images: images.map((src) => ({ src, alt: item.title })),
    thumbnail: images[0],
    rating: item.rating,
    reviewCount: item.reviews,
    price: item.price,
    currency: item.currency,
    availability: item.availability,
    badges: item.badges,
    featured: item.featured,
  };
}

export default function ProductsGrid({ initial }: { initial?: CataloguePage }): React.JSX.Element {
  const { t, tRaw, locale } = useLocale();
  const reduced = useReducedMotion();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterTrigger = useRef<HTMLButtonElement>(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(DEFAULT_CATALOGUE_SORT);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const { key, value } = (e as CustomEvent).detail;
      switch (key) {
        case "search": setSearch(value); break;
        case "selectedGoals": setSelectedGoals(value); break;
        case "selectedCategory": setSelectedCategory(value); break;
        case "selectedTopics": setSelectedTopics(value); break;
        case "sort": setSort(value); break;
      }
    };
    window.addEventListener("products-filter-request", handler);
    return () => window.removeEventListener("products-filter-request", handler);
  }, []);

  const [debouncedSearch, setDebouncedSearch] = useState("");
  const trimmedSearch = search.trim();
  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(trimmedSearch), trimmedSearch ? 300 : 0);
    return () => window.clearTimeout(timeout);
  }, [trimmedSearch]);
  const requestSearch = trimmedSearch ? debouncedSearch : "";
  const searchPending = trimmedSearch !== requestSearch;
  const isDefaultView = !requestSearch && sort === DEFAULT_CATALOGUE_SORT && !selectedCategory &&
    selectedGoals.length === 0 && selectedTopics.length === 0;
  const { data, error, isLoading, isValidating, size, mutate: retryProducts, setSize } = useSWRInfinite<CataloguePage>(
    (index, previous) => {
      if (previous && !previous.hasMore) return null;
      const params = new URLSearchParams({ locale, page: String(index + 1), sort });
      if (requestSearch) params.set("search", requestSearch);
      if (selectedCategory) params.set("category", selectedCategory);
      if (selectedGoals.length) params.set("goals", [...new Set(selectedGoals)].sort().join(","));
      if (selectedTopics.length) params.set("topics", [...new Set(selectedTopics)].sort().join(","));
      return "/api/produits?" + params;
    },
    async (url: string) => {
      const payload = await readApiJson(url) as CataloguePage | null;
      if (!Array.isArray(payload?.items) || !Number.isSafeInteger(payload.catalogueTotal)) throw new ApiReadError(422, "Invalid products response");
      return payload;
    },
    { fallbackData: initial && isDefaultView ? [initial] : undefined, keepPreviousData: true },
  );
  const initialFailure = !data && !error && isDefaultView && !initial;
  const loading = isValidating && (!data?.length || size > data.length);
  const showFailure = Boolean(error) || initialFailure;
  const items = useMemo(() => data?.flatMap((page) => page.items) ?? [], [data]);
  const hasMore = data?.at(-1)?.hasMore ?? false;
  const total = data?.[0]?.total ?? 0;
  const hasVerifiedReviews = data?.[0]?.hasVerifiedReviews ?? initial?.hasVerifiedReviews ?? false;
  const sortOptions = useMemo(() => catalogueSortOptions(hasVerifiedReviews), [hasVerifiedReviews]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || isValidating || error || searchPending) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void setSize((size) => size + 1).catch(() => undefined);
    }, { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, isValidating, error, searchPending, setSize]);

  // ── Available filter values come from the live backend catalogue ──
  const goalOptions = useMemo(
    () => (items.length > 0 ? uniqueSorted(items.flatMap((i) => i.goals)) : FALLBACK_GOAL_OPTIONS),
    [items]
  );
  const categoryOptions = useMemo(
    () => (items.length > 0 ? uniqueSorted(items.map((i) => i.category)) : FALLBACK_CATEGORY_OPTIONS),
    [items]
  );
  const topicOptions = useMemo(
    () => (items.length > 0 ? uniqueSorted(items.flatMap((i) => i.topics)) : FALLBACK_TOPIC_OPTIONS),
    [items]
  );

  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("products-update", {
        detail: {
          search,
          count: total,
          selectedGoals,
          selectedCategory,
          selectedTopics,
          sort,
          hasVerifiedReviews,
          goalOptions,
          categoryOptions,
          topicOptions,
        },
      })
    );
  }, [search, total, selectedGoals, selectedCategory, selectedTopics, sort, hasVerifiedReviews, goalOptions, categoryOptions, topicOptions]);

  // ── Active filter pills ──
  const activeFilters = useMemo<ActiveFilter[]>(() => {
    const filters: ActiveFilter[] = [];
    if (search) filters.push({ type: "search", value: search, label: search });
    if (selectedCategory) filters.push({ type: "category", value: selectedCategory, label: safeLabel(tRaw, `produits.filters.${selectedCategory}`, selectedCategory) });
    selectedGoals.forEach((g) => filters.push({ type: "goal", value: g, label: safeLabel(tRaw, `produits.filters.goalLabels.${g}`, g) }));
    selectedTopics.forEach((tp) => filters.push({ type: "topic", value: tp, label: safeLabel(tRaw, `produits.filters.topicLabels.${tp}`, tp) }));
    if (sort !== DEFAULT_CATALOGUE_SORT) filters.push({ type: "sort", value: sort, label: t(`produits.sort.${sort}`) });
    return filters;
  }, [search, selectedCategory, selectedGoals, selectedTopics, sort, t, tRaw]);

  const removeFilter = useCallback((filter: ActiveFilter) => {
    switch (filter.type) {
      case "search": setSearch(""); break;
      case "category": setSelectedCategory(null); break;
      case "goal": setSelectedGoals((prev) => prev.filter((g) => g !== filter.value)); break;
      case "topic": setSelectedTopics((prev) => prev.filter((tp) => tp !== filter.value)); break;
      case "sort": setSort(DEFAULT_CATALOGUE_SORT); break;
    }
  }, []);

  const clearAllFilters = useCallback(() => {
    setSearch("");
    setSelectedCategory(null);
    setSelectedGoals([]);
    setSelectedTopics([]);
    setSort(DEFAULT_CATALOGUE_SORT);
  }, []);

  const hasActiveFilters = activeFilters.length > 0;

  // ── Translated labels for dropdown items ──
  const goalLabels = useMemo(() => {
    const map: Record<string, string> = {};
    goalOptions.forEach((g) => { map[g] = safeLabel(tRaw, `produits.filters.goalLabels.${g}`, g); });
    return map;
  }, [goalOptions, tRaw]);

  const categoryLabels = useMemo(() => {
    const map: Record<string, string> = {};
    categoryOptions.forEach((c) => { map[c] = safeLabel(tRaw, `produits.filters.${c}`, c); });
    return map;
  }, [categoryOptions, tRaw]);

  const topicLabels = useMemo(() => {
    const map: Record<string, string> = {};
    topicOptions.forEach((tp) => { map[tp] = safeLabel(tRaw, `produits.filters.topicLabels.${tp}`, tp); });
    return map;
  }, [topicOptions, tRaw]);

  const sortLabels = useMemo(() => {
    const map: Record<string, string> = {};
    sortOptions.forEach((s) => { map[s] = t(`produits.sort.${s}`); });
    return map;
  }, [sortOptions, t]);

  return (
    <ShopMotion layout>
    <ShopCollectionHero />
    <section id={SHOP_COLLECTION_ID} tabIndex={-1} aria-labelledby="shop-collection-heading" data-section-bg="light" className="min-h-[70svh] scroll-mt-28 bg-[#F2EFE9] px-4 pb-16 pt-5 focus:outline-none sm:px-8 sm:pt-7 lg:pb-24">
      <div className="mx-auto max-w-[72rem]">
        <h2 id="shop-collection-heading" className="sr-only">{t("produits.collection.catalogue")}</h2>
        <div
          data-filter-bar
          className="mb-3 rounded-2xl border border-deep-navy/10 bg-ivory p-2 sm:p-3"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || event.defaultPrevented || !filtersOpen) return;
            setFiltersOpen(false);
            filterTrigger.current?.focus();
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative flex min-w-32 flex-[1_1_12rem] items-center rounded-full bg-warm-sand text-deep-navy focus-within:outline-2 focus-within:outline-wenaya-teal sm:max-w-md">
              <svg aria-hidden="true" className="pointer-events-none absolute left-3.5 size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" />
              </svg>
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
                aria-label={t("produits.search")} placeholder={t("produits.search")}
                className="min-h-11 w-full min-w-0 rounded-full bg-transparent pl-10 pr-4 text-sm outline-none placeholder:text-graphite"
              />
            </label>
            <button ref={filterTrigger} type="button" aria-expanded={filtersOpen} aria-controls="shop-filters"
              onClick={() => setFiltersOpen((open) => !open)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-deep-navy/15 px-4 text-sm font-semibold text-deep-navy hover:bg-warm-sand focus-visible:outline-2 focus-visible:outline-wenaya-teal"
            >
              <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M3 6h18M6 12h12m-9 6h6" />
              </svg>
              {t("produits.filterToggle")}{activeFilters.length > 0 ? " (" + activeFilters.length + ")" : ""}
            </button>
            <div className="relative ml-auto flex items-center">
              <select aria-label={t("produits.collection.sortLabel")} value={sort}
                onChange={(event) => setSort(event.target.value)}
                disabled={sortOptions.length === 1}
                className="min-h-11 appearance-none rounded-full border border-deep-navy/15 bg-ivory pl-4 pr-9 text-sm text-deep-navy focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:text-graphite"
              >
                {sortOptions.map((option) => <option key={option} value={option}>{sortLabels[option]}</option>)}
              </select>
              <svg aria-hidden="true" className="pointer-events-none absolute right-3.5 size-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m3 6 5 5 5-5" />
              </svg>
            </div>
            <div className="empty:hidden"><ShopCartButton /></div>
          </div>
          <div id="shop-filters" hidden={!filtersOpen} className="mt-2 border-t border-deep-navy/10 pt-2">
            <div className="grid gap-2 sm:grid-cols-3">
              <MinimalDropdown
                label={t("produits.filters.goals")}
                options={goalOptions}
                selected={selectedGoals}
                onChange={setSelectedGoals}
                multi
                labels={goalLabels}
              />
              <MinimalDropdown
                label={selectedCategory ? safeLabel(tRaw, `produits.filters.${selectedCategory}`, selectedCategory) : t("produits.filters.categories")}
                options={categoryOptions}
                selected={selectedCategory ? [selectedCategory] : []}
                onChange={(v) => setSelectedCategory(v[0] || null)}
                multi={false}
                labels={categoryLabels}
              />
              <MinimalDropdown
                label={t("produits.filters.topics")}
                options={topicOptions}
                selected={selectedTopics}
                onChange={setSelectedTopics}
                multi
                labels={topicLabels}
              />
            </div>
          </div>
        </div>

        {/* ── Active filter pills ── */}
        <ActiveFilters
          filters={activeFilters}
          onRemove={removeFilter}
          onClearAll={hasActiveFilters ? clearAllFilters : undefined}
          clearLabel={t("produits.filters.clearAll")}
          removeLabel={t("produits.collection.removeFilter")}
        />

        {/* ── Result count ── */}
        <p className="mb-3 mt-2 text-xs font-medium text-[#665c51]" aria-live="polite">
          {data ? `${total} ${t("produits.count")}` : ""}
        </p>

        {/* ── Product grid ── */}
          <div className="relative grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            <AnimatePresence initial={false} mode={reduced ? "sync" : "popLayout"}>
              {items.map((item, i) => (
                <m.div
                  key={item.slug}
                  layout={reduced ? false : "position"}
                  initial={reduced ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.22, ease: shopEase }}
                >
                  <div className={i > 0 && i < 6 ? "shop-product-entrance h-full" : "h-full"} style={{ "--shop-enter-delay": Math.min(i, 5) * 45 + "ms" } as React.CSSProperties}>
                    <ProductCard product={toProduct(item)} />
                  </div>
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        {items.length === 0 && data && !isLoading && !loading && !showFailure && !searchPending ? (
          <EmptyState message={t(data[0]?.catalogueTotal === 0 ? "produits.catalogueEmpty" : "produits.noProducts")} />
        ) : null}

        {showFailure && (
          <div className="rounded-2xl border border-[#d4c9b9] bg-[#faf7f1] px-5 py-8 text-center text-sm text-[#514d47]" role="alert">
            <p>{t(data ? "produits.catalogueStale" : "produits.catalogueUnavailable")}</p>
            <button type="button" className="mt-4 min-h-11 rounded-full border border-[#cdbba5] px-5 font-medium text-[#0B1220] disabled:opacity-50" disabled={isValidating} onClick={() => { void retryProducts().catch(() => undefined); }}>
              {t("produits.catalogueRetry")}
            </button>
          </div>
        )}

        {/* ── Loading skeleton ── */}
        {!showFailure && (loading || searchPending) && items.length === 0 && (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* ── Sentinel for infinite scroll ── */}
        {hasMore && (
          <div ref={sentinelRef} className="h-10 w-full" />
        )}

        {/* ── Loading indicator (page 2+) ── */}
        {loading && items.length > 0 && (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-2 border-[#B88A5A] border-t-transparent rounded-full motion-safe:animate-spin" />
          </div>
        )}
      </div>
    </section>
    </ShopMotion>
  );
}
