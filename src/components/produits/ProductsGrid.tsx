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
import { DEFAULT_CATALOGUE_SORT } from "@/lib/products/catalogue-sort";
import useSWRInfinite from "swr/infinite";
import { ApiReadError, readApiJson } from "@/lib/browser-data";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import CatalogueFilterPanel from "./CatalogueFilterPanel";
import { MinimalDropdown } from "./FilterDropdown";
import type { CatalogueFilterGroup } from "./CatalogueFilterPanel";
import ProductCard from "./ProductCard";
import ShopCollectionHero, { SHOP_COLLECTION_ID } from "./ShopCollectionHero";
import ActiveFilters from "./ActiveFilters";
import type { ActiveFilter } from "./ActiveFilters";
import EmptyState from "./EmptyState";
import SkeletonCard from "./SkeletonCard";
import type { Product } from "@/types/product";

import type { ProductItem } from "@/lib/products/api-adapter";
import type { CatalogueFacet, CataloguePage } from "@/lib/products/catalogue";

const EMPTY_FACETS: CataloguePage["facets"] = { categories: [], goals: [], topics: [] };
const DEFAULT_SORT_OPTIONS = [DEFAULT_CATALOGUE_SORT];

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
    shortDescription: item.shortDescription,
    brand: item.brand,
    category: item.category ?? "",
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
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(DEFAULT_CATALOGUE_SORT);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setFiltersOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const { key, value } = (e as CustomEvent).detail;
      switch (key) {
        case "search": setSearch(value); break;
        case "open": if (!window.matchMedia("(min-width: 1024px)").matches) setFiltersOpen(true); break;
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
      for (const goal of [...new Set(selectedGoals)].sort()) params.append("goals[]", goal);
      for (const topic of [...new Set(selectedTopics)].sort()) params.append("topics[]", topic);
      return "/api/produits?" + params;
    },
    async (url: string) => {
      const payload = await readApiJson(url) as CataloguePage | null;
      if (!Array.isArray(payload?.items) || !Number.isSafeInteger(payload.catalogueTotal) || !Array.isArray(payload.facets?.categories) ||
        !Array.isArray(payload.facets?.goals) || !Array.isArray(payload.facets?.topics) || !Array.isArray(payload.sortOptions)) throw new ApiReadError(422, "Invalid products response");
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
  const sortOptions = data?.[0]?.sortOptions ?? initial?.sortOptions ?? DEFAULT_SORT_OPTIONS;
  const facets = data?.[0]?.facets ?? initial?.facets ?? EMPTY_FACETS;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || isValidating || error || searchPending) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) void setSize((size) => size + 1).catch(() => undefined);
    }, { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, isValidating, error, searchPending, setSize]);

  const goalOptions = useMemo(() => facets.goals.map(({ value }) => value), [facets]);
  const categoryOptions = useMemo(() => facets.categories.map(({ value }) => value), [facets]);
  const topicOptions = useMemo(() => facets.topics.map(({ value }) => value), [facets]);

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
          sortOptions,
          hasVerifiedReviews,
          goalOptions,
          categoryOptions,
          topicOptions,
        },
      })
    );
  }, [search, total, selectedGoals, selectedCategory, selectedTopics, sort, sortOptions, hasVerifiedReviews, goalOptions, categoryOptions, topicOptions]);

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

  function labelOptions(options: CatalogueFacet[], prefix: string) {
    return options.map((option) => ({ ...option, label: safeLabel(tRaw, prefix + option.value, option.value) }));
  }

  const groups: CatalogueFilterGroup[] = [
    {
      id: "categories", label: t("produits.filters.categories"),
      options: labelOptions(facets.categories, "produits.filters."),
      selected: selectedCategory ? [selectedCategory] : [],
      onChange: (values) => setSelectedCategory(values[0] ?? null),
      onSelect: (value) => setSelectedCategory((previous) => previous === value ? null : value),
    },
    {
      id: "goals", label: t("produits.filters.goals"),
      options: labelOptions(facets.goals, "produits.filters.goalLabels."),
      selected: selectedGoals,
      onChange: setSelectedGoals,
      onSelect: (value) => setSelectedGoals((previous) => previous.includes(value) ? previous.filter((entry) => entry !== value) : [...previous, value]),
    },
    {
      id: "topics", label: t("produits.filters.topics"),
      options: labelOptions(facets.topics, "produits.filters.topicLabels."),
      selected: selectedTopics,
      onChange: setSelectedTopics,
      onSelect: (value) => setSelectedTopics((previous) => previous.includes(value) ? previous.filter((entry) => entry !== value) : [...previous, value]),
    },
  ];

  return (
    <ShopMotion layout>
    <ShopCollectionHero />
    <section id={SHOP_COLLECTION_ID} tabIndex={-1} aria-labelledby="shop-collection-heading" data-section-bg="light" className="min-h-[70svh] scroll-mt-28 bg-[#F2EFE9] px-4 pb-16 pt-5 focus:outline-none sm:px-8 sm:pt-7 lg:pb-24">
      <div className="mx-auto max-w-[72rem]">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 sm:mb-7">
          <h2 id="shop-collection-heading" className="font-heading text-[clamp(1.8rem,4vw,2.75rem)] font-medium tracking-tight text-deep-navy">{t("produits.collection.catalogue")}</h2>
          <p aria-live="polite" className="text-xs font-medium tabular-nums text-graphite sm:text-sm">
            {data ? total + " " + t(total === 1 ? "produits.collection.oneProduct" : "produits.count") : ""}
          </p>
        </div>
        <div data-filter-bar className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-deep-navy/10 py-2 sm:gap-x-6">
          <label className="flex min-w-[8.5rem] flex-[1_1_10rem] items-center gap-3 text-deep-navy focus-within:text-wenaya-teal sm:max-w-sm">
            <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 5 5" />
            </svg>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
              aria-label={t("produits.search")} placeholder={t("produits.search")}
              className="min-h-11 w-full min-w-0 border-b border-transparent bg-transparent text-sm text-deep-navy outline-none placeholder:text-graphite focus:border-wenaya-teal"
            />
          </label>
          <button type="button" aria-haspopup="dialog" onClick={() => setFiltersOpen(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-sm font-semibold text-deep-navy hover:text-graphite focus-visible:outline-2 focus-visible:outline-wenaya-teal lg:hidden">
            <svg aria-hidden="true" className="size-4 text-wenaya-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M3 6h18M6 12h12m-9 6h6" />
            </svg>
            {t("produits.filterToggle")}
          </button>
          <div className="hidden items-center gap-1 lg:flex">
            {groups.map((group) => (
              <MinimalDropdown key={group.id} label={group.label} options={group.options.map(({ value }) => value)}
                selected={group.selected} onChange={group.onChange} multi={group.id !== "categories"}
                labels={Object.fromEntries(group.options.map(({ value, label }) => [value, label]))}
                counts={Object.fromEntries(group.options.map(({ value, count }) => [value, count]))} />
            ))}
          </div>
            <div className="relative ml-auto hidden items-center lg:flex">
              <select aria-label={t("produits.collection.sortLabel")} value={sortOptions.includes(sort) ? sort : DEFAULT_CATALOGUE_SORT}
                disabled={sortOptions.length < 2}
                onChange={(event) => setSort(event.target.value)}
                className="min-h-11 max-w-full appearance-none rounded bg-transparent pl-2 pr-7 text-sm text-deep-navy focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:cursor-not-allowed disabled:opacity-45"
              >
                {sortOptions.map((option) => <option key={option} value={option}>{t(option === DEFAULT_CATALOGUE_SORT ? "produits.collection.defaultOrder" : `produits.sort.${option}`)}</option>)}
              </select>
              <svg aria-hidden="true" className="pointer-events-none absolute right-1.5 size-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="m3 6 5 5 5-5" />
              </svg>
            </div>
          <div className="empty:hidden"><ShopCartButton /></div>
        </div>
        {filtersOpen && (
          <CatalogueFilterPanel groups={groups} sort={sort} sortOptions={sortOptions} onSort={setSort} onClose={() => setFiltersOpen(false)}
            onReset={() => { setSelectedCategory(null); setSelectedGoals([]); setSelectedTopics([]); setSort(DEFAULT_CATALOGUE_SORT); }} />
        )}

        {/* ── Active filter pills ── */}
        <ActiveFilters
          filters={activeFilters}
          onRemove={removeFilter}
          onClearAll={hasActiveFilters ? clearAllFilters : undefined}
          clearLabel={t("produits.filters.clearAll")}
          removeLabel={t("produits.collection.removeFilter")}
        />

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
