import { NextResponse } from "next/server";
import { feedbackSchema } from "@/features/feedback/schemas";
import { requireAdminApi } from "@/lib/auth";
import { appendFeedback, readFeedback } from "@/lib/feedback";

export async function GET() {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const data = await readFeedback();
  return NextResponse.json({ data, total: data.length });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Request body must be valid JSON" },
      { status: 400 },
    );
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const created = await appendFeedback(parsed.data);
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not save feedback" }, { status: 500 });
  }
}
