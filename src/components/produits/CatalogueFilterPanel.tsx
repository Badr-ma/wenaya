"use client";

import ShopDialog from "@/components/shop/ShopDialog";
import { useLocale } from "@/contexts/LanguageContext";
import { DEFAULT_CATALOGUE_SORT } from "@/lib/products/catalogue-sort";

export type CatalogueFilterGroup = {
  id: string;
  label: string;
  options: { value: string; label: string; count: number }[];
  selected: string[];
  onSelect: (value: string) => void;
  onChange: (values: string[]) => void;
};

export default function CatalogueFilterPanel({ groups, sort, sortOptions, onSort, onClose, onReset }: {
  groups: CatalogueFilterGroup[];
  sort: string;
  sortOptions: string[];
  onSort: (value: string) => void;
  onClose: () => void;
  onReset: () => void;
}) {
  const { t } = useLocale();

  return (
    <ShopDialog sheet titleId="catalogue-filter-heading" onClose={onClose}>
      {(close) => (
        <>
          <div className="flex items-center justify-between gap-5 border-b border-deep-navy/10 px-5 py-4 sm:px-8">
            <h2 id="catalogue-filter-heading" className="font-heading text-2xl font-medium">{t("produits.filterToggle")}</h2>
            <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full text-xl hover:bg-warm-sand focus-visible:outline-2 focus-visible:outline-wenaya-teal" aria-label={t("produits.collection.finishFilters")}>×</button>
          </div>
          <div className="divide-y divide-deep-navy/10 overflow-y-auto overscroll-contain px-5 sm:px-8">
            <div className="py-4">
              <label className="flex items-center justify-between gap-3 text-sm font-semibold">
                {t("produits.collection.sortLabel")}
                <select value={sortOptions.includes(sort) ? sort : DEFAULT_CATALOGUE_SORT} onChange={(event) => onSort(event.target.value)}
                  disabled={sortOptions.length < 2} className="min-h-11 min-w-0 max-w-[65%] rounded bg-transparent px-1 text-sm font-medium focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-45">
                  {sortOptions.map((option) => <option key={option} value={option}>{t(option === DEFAULT_CATALOGUE_SORT ? "produits.collection.defaultOrder" : `produits.sort.${option}`)}</option>)}
                </select>
              </label>
            </div>
            {groups.map((group) => (
              <div key={group.id} role="group" aria-labelledby={`catalogue-filter-${group.id}`} className="py-5">
                <h3 id={`catalogue-filter-${group.id}`} className="mb-3 text-sm font-semibold">{group.label}</h3>
                {group.options.length === 0 && (
                  <p className="text-sm text-graphite/70">{t("produits.filters.noOptions")}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {group.options.map(({ value, label, count }) => {
                    const active = group.selected.includes(value);
                    return (
                      <button type="button" key={value} aria-pressed={active} onClick={() => group.onSelect(value)}
                        className={`min-h-11 max-w-full break-words rounded-full border px-4 text-sm motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wenaya-teal ${active ? "border-deep-navy bg-deep-navy text-ivory" : "border-deep-navy/15 hover:bg-warm-sand"}`}>
                        {label} <span className="ml-1 text-xs tabular-nums opacity-75">· {count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between gap-3 border-t border-deep-navy/10 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
            <button type="button" onClick={onReset} disabled={sort === DEFAULT_CATALOGUE_SORT && !groups.some((group) => group.selected.length)} className="min-h-11 rounded px-2 text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:opacity-45">
              {t("produits.filters.clearAll")}
            </button>
            <button type="button" onClick={close} className="min-h-11 rounded-full bg-bronze px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wenaya-teal">
              {t("produits.collection.finishFilters")}
            </button>
          </div>
        </>
      )}
    </ShopDialog>
  );
}
