"use client";

import { useState } from "react";
import { CircleAlert, SearchX } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { CardGridSkeleton } from "@/components/ui/Skeleton";
import ArtifactGrid from "@/features/explorer/ArtifactGrid";
import FilterPanel from "@/features/explorer/FilterPanel";
import { useArtifactFilters } from "@/features/explorer/hooks/useArtifactFilters";
import type { Filters } from "@/features/explorer/hooks/useArtifactFilters";
import QuickViewModal from "@/features/explorer/QuickViewModal";
import SearchBar from "@/features/explorer/SearchBar";
import type { Artifact } from "@/types/artifact";

interface ExplorerClientProps {
  initialArtifacts: Artifact[];
  initialFilters: Filters;
  periods: string[];
}

export default function ExplorerClient({
  initialArtifacts,
  initialFilters,
  periods,
}: ExplorerClientProps) {
  const { filters, update, reset, retry, hasActiveFilters, artifacts, failed, loading } =
    useArtifactFilters(initialFilters, initialArtifacts);
  const [quickView, setQuickView] = useState<Artifact | null>(null);

  let content;
  if (loading) {
    content = <CardGridSkeleton count={6} />;
  } else if (failed) {
    content = (
      <EmptyState
        icon={CircleAlert}
        title="Could not load artifacts"
        message="Something went wrong while searching the collection."
        action={<Button onClick={retry}>Try again</Button>}
      />
    );
  } else if (artifacts.length === 0) {
    content = (
      <EmptyState
        icon={SearchX}
        title="No artifacts match"
        message="Try a different search or clear some filters."
        action={<Button onClick={reset}>Clear filters</Button>}
      />
    );
  } else {
    content = <ArtifactGrid artifacts={artifacts} onQuickView={setQuickView} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <SearchBar value={filters.q} onChange={(q) => update({ q })} />
      <FilterPanel
        filters={filters}
        periods={periods}
        onChange={update}
        onReset={reset}
        canReset={hasActiveFilters}
      />
      <p className="text-sm text-muted" aria-live="polite">
        {loading
          ? "Searching..."
          : `${artifacts.length} ${artifacts.length === 1 ? "artifact" : "artifacts"}`}
      </p>
      {content}
      <QuickViewModal artifact={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
