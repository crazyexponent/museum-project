"use server";

import { redirect } from "next/navigation";
import { loginSchema } from "@/features/auth/schemas";
import { endAdminSession, startAdminSession } from "@/lib/auth";
import { ROUTES } from "@/lib/navigation";
import { passwordMatches } from "@/lib/session-token";
import type { ActionState } from "@/types/action";

export async function loginAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({ password: formData.get("password") ?? "" });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted field.",
      fieldErrors: { password: parsed.error.issues.map((issue) => issue.message) },
    };
  }

  if (!passwordMatches(parsed.data.password)) {
    return { status: "error", message: "Incorrect password." };
  }

  await startAdminSession();
  redirect(ROUTES.admin);
}

export async function logoutAction(): Promise<void> {
  await endAdminSession();
  redirect(ROUTES.adminLogin);
}
