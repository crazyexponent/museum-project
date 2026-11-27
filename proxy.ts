import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, verifySessionToken } from "@/lib/session-token";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = verifySessionToken(request.cookies.get(ADMIN_COOKIE_NAME)?.value);
  const onLoginPage = pathname === "/admin/login";

  if (!signedIn && !onLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  if (signedIn && onLoginPage) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
