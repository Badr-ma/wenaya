/**
 * ActiveFilters — displays active product filters as removable pills/chips.
 * Client-compatible (receives callbacks from parent).
 *
 * The parent provides prepared filter objects with display labels.
 * This component owns no data logic, no translations, no product imports.
 */

type ActiveFilter = {
  type: "category" | "goal" | "topic" | "search" | "sort";
  value: string;
  label: string;
};

type ActiveFiltersProps = {
  filters: ActiveFilter[];
  onRemove: (filter: ActiveFilter) => void;
  onClearAll?: () => void;
  clearLabel?: string;
  removeLabel: string;
};

export default function ActiveFilters({
  filters,
  onRemove,
  onClearAll,
  clearLabel,
  removeLabel,
}: ActiveFiltersProps): React.JSX.Element | null {
  if (filters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <span
          key={`${filter.type}-${filter.value}`}
          className="inline-flex max-w-full items-center gap-1 break-all rounded-full bg-deep-navy/5 pl-3 pr-1 text-xs font-medium text-deep-navy motion-safe:transition-colors hover:bg-deep-navy/10"
        >
          {filter.label}
          <button
            type="button"
            onClick={() => onRemove(filter)}
            className="grid size-7 place-items-center rounded-full text-graphite hover:bg-deep-navy/10 focus-visible:outline-2 focus-visible:outline-wenaya-teal"
            aria-label={`${removeLabel} ${filter.label}`}
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 3l6 6M9 3l-6 6" />
            </svg>
          </button>
        </span>
      ))}

      {onClearAll && clearLabel && (
        <button
          type="button"
          onClick={onClearAll}
          className="ml-1 min-h-8 rounded text-xs font-medium text-deep-navy underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-wenaya-teal"
        >
          {clearLabel}
        </button>
      )}
    </div>
  );
}

export type { ActiveFilter, ActiveFiltersProps };
