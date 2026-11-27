import { CATEGORIES, GALLERY_IDS } from "@/types/artifact";
import type { Artifact, Category, GalleryId } from "@/types/artifact";

export const SORT_KEYS = ["name", "oldest", "newest"] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export interface ArtifactQuery {
  q?: string;
  gallery?: GalleryId;
  category?: Category;
  period?: string;
  sort?: SortKey;
  limit?: number;
}

type RawParams = Record<string, string | string[] | undefined> | URLSearchParams;

function readParam(params: RawParams, key: string): string | undefined {
  if (params instanceof URLSearchParams) {
    return params.get(key)?.trim() || undefined;
  }
  const value = params[key];
  const single = Array.isArray(value) ? value[0] : value;
  return single?.trim() || undefined;
}

export function parseArtifactQuery(params: RawParams): ArtifactQuery {
  const gallery = readParam(params, "gallery");
  const category = readParam(params, "category");
  const sort = readParam(params, "sort");
  const limit = Number(readParam(params, "limit"));

  return {
    q: readParam(params, "q"),
    gallery: GALLERY_IDS.find((id) => id === gallery),
    category: CATEGORIES.find((item) => item === category),
    period: readParam(params, "period"),
    sort: SORT_KEYS.find((key) => key === sort),
    limit: Number.isInteger(limit) && limit > 0 ? limit : undefined,
  };
}

function matchesText(artifact: Artifact, text: string): boolean {
  const haystack = [
    artifact.name,
    artifact.period,
    artifact.category,
    artifact.origin,
    artifact.summary,
  ]
    .join(" ")
    .toLowerCase();
  return text
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

export function filterArtifacts(artifacts: Artifact[], query: ArtifactQuery): Artifact[] {
  const filtered = artifacts.filter((artifact) => {
    if (query.q && !matchesText(artifact, query.q)) return false;
    if (query.gallery && artifact.gallery !== query.gallery) return false;
    if (query.category && artifact.category !== query.category) return false;
    if (query.period && artifact.period !== query.period) return false;
    return true;
  });

  const sorted = [...filtered];
  if (query.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (query.sort === "oldest") sorted.sort((a, b) => a.yearSort - b.yearSort);
  if (query.sort === "newest") sorted.sort((a, b) => b.yearSort - a.yearSort);

  return query.limit ? sorted.slice(0, query.limit) : sorted;
}

export function getPeriods(artifacts: Artifact[]): string[] {
  const ordered = [...artifacts].sort((a, b) => a.yearSort - b.yearSort);
  return Array.from(new Set(ordered.map((artifact) => artifact.period)));
}
