"use client";

import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import type { SortKey } from "@/lib/artifact-query";
import type { Artifact, Category, GalleryId } from "@/types/artifact";

export interface Filters {
  q: string;
  gallery: "" | GalleryId;
  category: "" | Category;
  period: string;
  sort: "" | SortKey;
}

interface FetchResult {
  key: string;
  artifacts: Artifact[];
  failed: boolean;
}

export function buildQueryString(filters: Filters): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.gallery) params.set("gallery", filters.gallery);
  if (filters.category) params.set("category", filters.category);
  if (filters.period) params.set("period", filters.period);
  if (filters.sort) params.set("sort", filters.sort);
  return params.toString();
}

export const emptyFilters: Filters = {
  q: "",
  gallery: "",
  category: "",
  period: "",
  sort: "",
};

export function useArtifactFilters(
  initialFilters: Filters,
  initialArtifacts: Artifact[],
) {
  const [filters, setFilters] = useState(initialFilters);
  const [retries, setRetries] = useState(0);
  const debouncedQuery = useDebounce(filters.q, 300);

  const queryString = buildQueryString({ ...filters, q: debouncedQuery });
  const requestKey = `${queryString}#${retries}`;

  const [result, setResult] = useState<FetchResult>({
    key: `${buildQueryString(initialFilters)}#0`,
    artifacts: initialArtifacts,
    failed: false,
  });

  useEffect(() => {
    if (result.key === requestKey) return;

    const controller = new AbortController();
    fetch(`/api/artifacts${queryString ? `?${queryString}` : ""}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json() as Promise<{ data: Artifact[] }>;
      })
      .then((json) => setResult({ key: requestKey, artifacts: json.data, failed: false }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setResult({ key: requestKey, artifacts: [], failed: true });
      });

    return () => controller.abort();
  }, [requestKey, queryString, result.key]);

  useEffect(() => {
    const target = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;
    window.history.replaceState(null, "", target);
  }, [queryString]);

  const update = (changes: Partial<Filters>) =>
    setFilters((current) => ({ ...current, ...changes }));
  const reset = () => setFilters(emptyFilters);
  const retry = () => setRetries((value) => value + 1);

  const hasActiveFilters =
    filters.q.trim() !== "" ||
    filters.gallery !== "" ||
    filters.category !== "" ||
    filters.period !== "" ||
    filters.sort !== "";

  return {
    filters,
    update,
    reset,
    retry,
    hasActiveFilters,
    artifacts: result.artifacts,
    failed: result.failed && result.key === requestKey,
    loading: result.key !== requestKey,
  };
}
