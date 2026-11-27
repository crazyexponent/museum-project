import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  SESSION_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "@/lib/session-token";
import { ROUTES } from "@/lib/navigation";
import type { ActionState } from "@/types/action";

export async function startAdminSession(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endAdminSession(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE_NAME);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE_NAME)?.value);
}

export async function requireAdminPage(): Promise<void> {
  if (!(await isAdmin())) redirect(ROUTES.adminLogin);
}

export async function requireAdminApi(): Promise<NextResponse | null> {
  if (await isAdmin()) return null;
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function guardAdminAction(): Promise<ActionState | null> {
  if (await isAdmin()) return null;
  return { status: "error", message: "You must be signed in as an admin to do this." };
}
