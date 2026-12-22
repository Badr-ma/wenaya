/**
 * Products Filter Bar — compact filter controls that replace the main nav
 * when the /produits page filter bar scrolls past the nav.
 * Shows search and result count, with access to the shared catalogue filter panel.
 * All labels use the locale-aware `t` function.
 */
"use client";

import { MinimalDropdown } from "../produits/FilterDropdown";
import { DEFAULT_CATALOGUE_SORT } from "@/lib/products/catalogue-sort";

interface Props {
  filterCount: number;
  filterSearch: string;
  filterGoals: string[];
  filterCategory: string | null;
  filterTopics: string[];
  filterSort: string;
  sortOptions: string[];
  hasVerifiedReviews: boolean;
  goalOptions?: string[];
  categoryOptions?: string[];
  topicOptions?: string[];
  onFilterChange: (key: string, value: unknown) => void;
  isDark: boolean;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  t: (key: string) => string;
  tRaw: <T>(path: string) => T;
}

export default function ProduitsFilterBar({
  filterCount,
  filterSearch,
  filterGoals,
  filterCategory,
  filterTopics,
  filterSort,
  sortOptions,
  goalOptions = [],
  categoryOptions = [],
  topicOptions = [],
  onFilterChange,
  isDark,
  mobileOpen,
  onToggleMobile,
  t,
  tRaw,
}: Props) {
  const labels = (options: string[], prefix: string) => Object.fromEntries(
    options.map((value) => {
      const translated = tRaw<string | undefined>(prefix + value);
      return [value, typeof translated === "string" ? translated : value];
    }),
  );
  return (
    <div className="flex items-center flex-1 min-w-0">
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <span className={`text-xs sm:text-sm whitespace-nowrap shrink-0 ${isDark ? "text-white/65" : "text-[#2B2F36]/65"}`}>
          {filterCount} {t("produits.count")}
        </span>
        <div className={`hidden sm:block w-px h-4 ${isDark ? "bg-white/[0.1]" : "bg-[#0B1220]/[0.06]"}`} />
        <button type="button" aria-haspopup="dialog" aria-label={t("produits.filterToggle")} onClick={() => onFilterChange("open", true)}
          className={`inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold focus-visible:outline-2 sm:px-2 lg:hidden ${isDark ? "text-white" : "text-deep-navy"}`}>
          <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
            <path d="M3 6h18M6 12h12m-9 6h6" />
          </svg>
          <span className="hidden sm:inline">{t("produits.filterToggle")}</span>
        </button>
        <div className="hidden items-center gap-1 lg:flex">
          <MinimalDropdown label={t("produits.filters.categories")} options={categoryOptions} selected={filterCategory ? [filterCategory] : []}
            onChange={(values) => onFilterChange("selectedCategory", values[0] ?? null)} multi={false} dark={isDark}
            labels={labels(categoryOptions, "produits.filters.")} />
          <MinimalDropdown label={t("produits.filters.goals")} options={goalOptions} selected={filterGoals}
            onChange={(values) => onFilterChange("selectedGoals", values)} multi dark={isDark}
            labels={labels(goalOptions, "produits.filters.goalLabels.")} />
          <MinimalDropdown label={t("produits.filters.topics")} options={topicOptions} selected={filterTopics}
            onChange={(values) => onFilterChange("selectedTopics", values)} multi dark={isDark}
            labels={labels(topicOptions, "produits.filters.topicLabels.")} />
          <select aria-label={t("produits.collection.sortLabel")} value={sortOptions.includes(filterSort) ? filterSort : DEFAULT_CATALOGUE_SORT}
            onChange={(event) => onFilterChange("sort", event.target.value)} disabled={sortOptions.length < 2}
            className={`min-h-11 max-w-48 rounded bg-transparent px-2 text-sm focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-45 ${isDark ? "text-white" : "text-deep-navy"}`}>
            {sortOptions.map((option) => <option className="bg-ivory text-deep-navy" key={option} value={option}>{t(option === DEFAULT_CATALOGUE_SORT ? "produits.collection.defaultOrder" : `produits.sort.${option}`)}</option>)}
          </select>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-auto">
        <svg className={`w-4 h-4 ${isDark ? "text-white/55" : "text-[#2B2F36]/55"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="search"
          aria-label={t("produits.search")}
          value={filterSearch}
          onChange={(e) => onFilterChange("search", e.target.value)}
          placeholder={t("produits.search")}
          className={`w-[110px] sm:w-[170px] py-1.5 bg-transparent border-b text-sm outline-none transition-colors ${
            isDark
              ? "text-white/85 placeholder-white/30 border-white/[0.2] focus:border-white/40"
              : "text-[#0B1220] placeholder-[#2B2F36]/35 border-[#0B1220]/[0.15] focus:border-[#0B1220]/40"
          }`}
        />
        <button
          onClick={onToggleMobile}
          className={`lg:hidden relative flex flex-col items-center justify-center w-11 h-11 rounded-xl transition-colors ml-1 sm:ml-0 ${isDark ? "hover:bg-white/[0.06]" : "hover:bg-black/[0.06]"}`}
          aria-label={t("nav.menu")}
        >
          <span className={`block w-[17px] h-[1.5px] rounded-full transition-all duration-300 origin-center ${isDark ? "bg-white/75" : "bg-[#0B1220]/60"} ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
          <span className={`block w-[17px] h-[1.5px] rounded-full mt-[5px] transition-all duration-300 ${isDark ? "bg-white/75" : "bg-[#0B1220]/60"} ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-[17px] h-[1.5px] rounded-full mt-[5px] transition-all duration-300 origin-center ${isDark ? "bg-white/75" : "bg-[#0B1220]/60"} ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
        </button>
      </div>
    </div>
  );
}
