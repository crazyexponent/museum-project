"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { GALLERY_LIST } from "@/lib/galleries";
import type { Artifact } from "@/types/artifact";

interface ManualPickerProps {
  artifacts: Artifact[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ManualPicker({
  artifacts,
  selectedId,
  onSelect,
}: ManualPickerProps) {
  const [text, setText] = useState("");
  const needle = text.trim().toLowerCase();
  const visible = artifacts.filter((artifact) =>
    artifact.name.toLowerCase().includes(needle),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="relative">
        <label htmlFor="picker-search" className="sr-only">
          Search exhibits
        </label>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id="picker-search"
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Search exhibits"
          className="h-11 w-full rounded-md border border-ivory/15 bg-charcoal pl-10 pr-3 text-ivory outline-none placeholder:text-muted focus:border-gold"
        />
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-muted">No exhibit matches your search.</p>
      ) : null}

      {GALLERY_LIST.map((gallery) => {
        const items = visible.filter((artifact) => artifact.gallery === gallery.id);
        if (items.length === 0) return null;
        return (
          <div key={gallery.id} className="flex flex-col gap-2">
            <h3 className="text-xs uppercase tracking-[0.22em] text-gold">
              {gallery.name}
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {items.map((artifact) => (
                <li key={artifact.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(artifact.id)}
                    aria-pressed={selectedId === artifact.id}
                    className="flex w-full flex-col rounded-md border border-ivory/10 bg-surface px-4 py-3 text-left transition-colors hover:border-gold/60 aria-pressed:border-gold aria-pressed:bg-gold/10"
                  >
                    <span className="text-ivory">{artifact.name}</span>
                    <span className="text-xs text-muted">
                      {artifact.period} · {artifact.date}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
