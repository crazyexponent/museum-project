"use client";

import { RotateCcw } from "lucide-react";
import SortSelect from "@/features/explorer/SortSelect";
import type { Filters } from "@/features/explorer/hooks/useArtifactFilters";
import { GALLERY_LIST } from "@/lib/galleries";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/types/artifact";
import type { Category } from "@/types/artifact";

interface FilterPanelProps {
  filters: Filters;
  periods: string[];
  onChange: (changes: Partial<Filters>) => void;
  onReset: () => void;
  canReset: boolean;
}

const selectClass =
  "h-11 rounded-md border border-ivory/15 bg-surface px-3 text-ivory outline-none focus:border-gold";

export default function FilterPanel({
  filters,
  periods,
  onChange,
  onReset,
  canReset,
}: FilterPanelProps) {
  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Gallery" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={filters.gallery === ""}
          onClick={() => onChange({ gallery: "" })}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition-colors",
            filters.gallery === ""
              ? "border-gold bg-gold text-charcoal"
              : "border-ivory/20 text-ivory/80 hover:border-gold/60",
          )}
        >
          All galleries
        </button>
        {GALLERY_LIST.map((gallery) => (
          <button
            key={gallery.id}
            type="button"
            aria-pressed={filters.gallery === gallery.id}
            onClick={() => onChange({ gallery: gallery.id })}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filters.gallery === gallery.id
                ? "border-gold bg-gold text-charcoal"
                : "border-ivory/20 text-ivory/80 hover:border-gold/60",
            )}
          >
            {gallery.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category-select"
            className="text-xs uppercase tracking-[0.2em] text-gold"
          >
            Category
          </label>
          <select
            id="category-select"
            value={filters.category}
            onChange={(event) =>
              onChange({ category: event.target.value as "" | Category })
            }
            className={selectClass}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="period-select"
            className="text-xs uppercase tracking-[0.2em] text-gold"
          >
            Historical period
          </label>
          <select
            id="period-select"
            value={filters.period}
            onChange={(event) => onChange({ period: event.target.value })}
            className={selectClass}
          >
            <option value="">All periods</option>
            {periods.map((period) => (
              <option key={period} value={period}>
                {period}
              </option>
            ))}
          </select>
        </div>
        <SortSelect value={filters.sort} onChange={(sort) => onChange({ sort })} />
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          className="flex h-11 items-center justify-center gap-2 rounded-md border border-ivory/15 text-sm text-ivory/80 transition-colors hover:border-gold/60 disabled:pointer-events-none disabled:opacity-40"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset filters
        </button>
      </div>
    </div>
  );
}
