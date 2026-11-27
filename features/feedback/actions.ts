"use server";

import { feedbackSchema } from "@/features/feedback/schemas";
import { appendFeedback } from "@/lib/feedback";
import type { ActionState } from "@/types/action";

export async function submitFeedbackAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = feedbackSchema.safeParse({
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    rating: Number(formData.get("rating") ?? 0),
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] = [...(fieldErrors[key] ?? []), issue.message];
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  try {
    await appendFeedback(parsed.data);
  } catch {
    return {
      status: "error",
      message: "We could not save your feedback right now. Please try again later.",
    };
  }

  return { status: "success", message: "Thank you for your feedback." };
}
