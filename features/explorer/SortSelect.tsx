"use client";

import { SORT_KEYS } from "@/lib/artifact-query";
import type { SortKey } from "@/lib/artifact-query";

const labels: Record<SortKey, string> = {
  name: "Name, A to Z",
  oldest: "Oldest first",
  newest: "Newest first",
};

interface SortSelectProps {
  value: "" | SortKey;
  onChange: (value: "" | SortKey) => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="sort-select"
        className="text-xs uppercase tracking-[0.2em] text-gold"
      >
        Sort
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(event) => onChange(event.target.value as "" | SortKey)}
        className="h-11 rounded-md border border-ivory/15 bg-surface px-3 text-ivory outline-none focus:border-gold"
      >
        <option value="">Collection order</option>
        {SORT_KEYS.map((key) => (
          <option key={key} value={key}>
            {labels[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
