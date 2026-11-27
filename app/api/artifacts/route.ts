import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { parseArtifactQuery } from "@/lib/artifact-query";
import { artifactSchema } from "@/lib/artifact-schema";
import { ArtifactError, createArtifact, getAllArtifacts } from "@/lib/artifacts";
import { requireAdminApi } from "@/lib/auth";

export async function GET(request: Request) {
  const query = parseArtifactQuery(new URL(request.url).searchParams);
  const data = await getAllArtifacts(query);
  return NextResponse.json({ data, total: data.length });
}

export async function POST(request: Request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  const parsed = artifactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const created = await createArtifact(parsed.data);
    revalidatePath("/", "layout");
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    if (error instanceof ArtifactError) {
      const status = error.code === "DUPLICATE" ? 409 : 400;
      return NextResponse.json({ error: error.message }, { status });
    }
    return NextResponse.json({ error: "Could not save the artifact" }, { status: 500 });
  }
}
