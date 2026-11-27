import { promises as fs } from "fs";
import path from "path";
import { artifactSchema, artifactsFileSchema } from "@/lib/artifact-schema";
import { filterArtifacts } from "@/lib/artifact-query";
import type { ArtifactQuery } from "@/lib/artifact-query";
import type { Artifact } from "@/types/artifact";

const DATA_FILE = path.join(process.cwd(), "data", "artifacts.json");

export type ArtifactErrorCode = "NOT_FOUND" | "DUPLICATE" | "INVALID";

export class ArtifactError extends Error {
  code: ArtifactErrorCode;

  constructor(code: ArtifactErrorCode, message: string) {
    super(message);
    this.name = "ArtifactError";
    this.code = code;
  }
}

let writeQueue: Promise<unknown> = Promise.resolve();

function withWriteLock<T>(task: () => Promise<T>): Promise<T> {
  const run = writeQueue.then(task, task);
  writeQueue = run.catch(() => undefined);
  return run;
}

async function readFile(): Promise<Artifact[]> {
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return artifactsFileSchema.parse(JSON.parse(raw));
}

async function writeFile(artifacts: Artifact[]): Promise<void> {
  const temporaryFile = `${DATA_FILE}.tmp`;
  await fs.writeFile(temporaryFile, `${JSON.stringify(artifacts, null, 2)}\n`, "utf-8");
  await fs.rename(temporaryFile, DATA_FILE);
}

function assertRelatedIdsExist(artifact: Artifact, all: Artifact[]): void {
  const known = new Set(all.map((item) => item.id));
  const unknown = artifact.relatedIds.filter(
    (id) => !known.has(id) || id === artifact.id,
  );
  if (unknown.length > 0) {
    throw new ArtifactError(
      "INVALID",
      `Unknown related artifacts: ${unknown.join(", ")}`,
    );
  }
}

export async function getAllArtifacts(query?: ArtifactQuery): Promise<Artifact[]> {
  const artifacts = await readFile();
  return query ? filterArtifacts(artifacts, query) : artifacts;
}

export async function getArtifactById(id: string): Promise<Artifact | null> {
  const artifacts = await readFile();
  return artifacts.find((artifact) => artifact.id === id) ?? null;
}

export async function getFeaturedArtifacts(limit = 6): Promise<Artifact[]> {
  const artifacts = await readFile();
  return artifacts.filter((artifact) => artifact.featured).slice(0, limit);
}

export async function getRelatedArtifacts(id: string, limit = 3): Promise<Artifact[]> {
  const artifacts = await readFile();
  const current = artifacts.find((artifact) => artifact.id === id);
  if (!current) return [];

  const linked = current.relatedIds
    .map((relatedId) => artifacts.find((artifact) => artifact.id === relatedId))
    .filter((artifact): artifact is Artifact => Boolean(artifact));

  const sameGallery = artifacts.filter(
    (artifact) =>
      artifact.id !== id &&
      artifact.gallery === current.gallery &&
      !current.relatedIds.includes(artifact.id),
  );

  return [...linked, ...sameGallery].slice(0, limit);
}

export function createArtifact(input: unknown): Promise<Artifact> {
  return withWriteLock(async () => {
    const parsed = artifactSchema.safeParse(input);
    if (!parsed.success) {
      throw new ArtifactError(
        "INVALID",
        parsed.error.issues[0]?.message ?? "Invalid artifact",
      );
    }
    const artifacts = await readFile();
    if (artifacts.some((artifact) => artifact.id === parsed.data.id)) {
      throw new ArtifactError(
        "DUPLICATE",
        `An artifact with id "${parsed.data.id}" exists`,
      );
    }
    assertRelatedIdsExist(parsed.data, artifacts);
    await writeFile([...artifacts, parsed.data]);
    return parsed.data;
  });
}

export function updateArtifact(id: string, input: unknown): Promise<Artifact> {
  return withWriteLock(async () => {
    const parsed = artifactSchema.safeParse(input);
    if (!parsed.success) {
      throw new ArtifactError(
        "INVALID",
        parsed.error.issues[0]?.message ?? "Invalid artifact",
      );
    }
    if (parsed.data.id !== id) {
      throw new ArtifactError("INVALID", "The artifact id cannot be changed");
    }
    const artifacts = await readFile();
    const index = artifacts.findIndex((artifact) => artifact.id === id);
    if (index === -1) {
      throw new ArtifactError("NOT_FOUND", `Artifact "${id}" was not found`);
    }
    assertRelatedIdsExist(parsed.data, artifacts);
    const next = [...artifacts];
    next[index] = parsed.data;
    await writeFile(next);
    return parsed.data;
  });
}

export function deleteArtifact(id: string): Promise<void> {
  return withWriteLock(async () => {
    const artifacts = await readFile();
    if (!artifacts.some((artifact) => artifact.id === id)) {
      throw new ArtifactError("NOT_FOUND", `Artifact "${id}" was not found`);
    }
    const remaining = artifacts
      .filter((artifact) => artifact.id !== id)
      .map((artifact) => ({
        ...artifact,
        relatedIds: artifact.relatedIds.filter((relatedId) => relatedId !== id),
      }));
    await writeFile(remaining);
  });
}
