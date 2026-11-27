import type { Artifact } from "@/types/artifact";

const FALLBACK_ORIGIN = "https://heritage.invalid";
const QUERY_KEYS = ["artifact", "id"];

function safeDecode(part: string): string {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}

function extractCandidates(raw: string): string[] {
  const candidates = [raw];
  try {
    const url = new URL(raw, FALLBACK_ORIGIN);
    for (const key of QUERY_KEYS) {
      const value = url.searchParams.get(key);
      if (value) candidates.push(value);
    }
    for (const segment of url.pathname.split("/")) {
      if (segment) candidates.push(safeDecode(segment));
    }
  } catch {
    return candidates.map(normalise).filter(Boolean);
  }
  return candidates.map(normalise).filter(Boolean);
}

function normalise(value: string): string {
  return value.trim().toLowerCase();
}

export function findArtifactByCode(
  value: string,
  artifacts: Artifact[],
): Artifact | null {
  const byId = new Map(artifacts.map((artifact) => [normalise(artifact.id), artifact]));
  for (const candidate of extractCandidates(value)) {
    const match = byId.get(candidate);
    if (match) return match;
  }
  return null;
}
