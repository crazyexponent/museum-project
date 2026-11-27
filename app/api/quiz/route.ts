import { NextResponse } from "next/server";
import { answersSchema, getPublicQuestions, scoreAnswers } from "@/lib/quiz";

export async function GET() {
  const data = await getPublicQuestions();
  return NextResponse.json({ data });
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

  const parsed = answersSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const result = await scoreAnswers(parsed.data.answers);
  if (!result) {
    return NextResponse.json(
      { error: "Provide exactly one answer for every question" },
      { status: 400 },
    );
  }

  return NextResponse.json(result);
}
