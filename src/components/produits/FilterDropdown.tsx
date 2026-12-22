/**
 * Filter Dropdown — reusable dropdown component for filter options.
 * MinimalDropdown: compact version for the nav filter bar.
 * Full FilterDropdown: larger version for the page filter section.
 * Both support multi-select and click-outside-to-close.
 */
"use client";

import { useState, useRef, useEffect, useId } from "react";

export function MinimalDropdown({
  label,
  options,
  selected,
  onChange,
  multi,
  dark,
  labels,
  counts,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (val: string[]) => void;
  multi: boolean;
  dark?: boolean;
  /** Maps raw option values to translated display labels */
  labels?: Record<string, string>;
  counts?: Record<string, number>;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const toggle = (val: string) => {
    if (multi) {
      onChange(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val]);
    } else {
      onChange(selected.includes(val) ? [] : [val]);
      setOpen(false);
      trigger.current?.focus();
    }
  };

  const hasSelection = selected.length > 0;

  return (
    <div className="relative shrink-0" ref={ref} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <button
        ref={trigger}
        type="button"
        disabled={options.length === 0}
        aria-expanded={open && options.length > 0}
        aria-controls={open && options.length > 0 ? optionsId : undefined}
        onClick={() => setOpen(!open)}
        className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded px-2 py-1.5 text-sm motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-wenaya-teal disabled:cursor-not-allowed disabled:opacity-45 ${
          dark
            ? hasSelection || open
              ? "border-b-white text-white font-semibold"
              : "text-white/70 hover:text-white"
            : hasSelection || open
              ? "border-b-[#765536] text-[#0B1220] font-semibold"
              : "text-[#514d47] hover:text-[#0B1220]"
        }`}
      >
        {label}
        <svg aria-hidden="true" className={`h-3 w-3 motion-safe:transition-transform ${open ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
        {hasSelection && multi && (
          <span className={`text-xs ml-0.5 ${dark ? "text-white/60" : "text-[#2B2F36]/60"}`}>({selected.length})</span>
        )}
      </button>

      {open && options.length > 0 && (
        <div id={optionsId} role="group" aria-label={label} className="absolute left-0 top-full z-[60] mt-1 max-h-[min(50vh,20rem)] min-w-48 max-w-[min(20rem,85vw)] overflow-y-auto rounded-lg border border-deep-navy/10 bg-ivory py-1.5 text-deep-navy shadow-lg">
          {options.map((opt) => {
            const active = selected.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(opt)}
                className={`flex min-h-11 w-full items-center gap-2 px-4 py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-wenaya-teal hover:bg-warm-sand ${
                  active
                    ? "text-[#0B1220] font-semibold"
                    : "text-graphite"
                }`}
              >
                <span className="flex-1">{labels?.[opt] ?? opt}</span>
                {counts?.[opt] !== undefined && <span className="text-xs tabular-nums text-graphite/70">{counts[opt]}</span>}
                {active && (
                  <svg className="w-3.5 h-3.5 text-[#B88A5A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
