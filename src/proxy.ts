import { NextResponse, type NextRequest } from "next/server";

import { SESSION_COOKIE } from "@/app/admin/_lib/session-cookie";
import { jwtSessionTokens } from "@/infrastructure/auth/jwt-session-tokens";

/** Quick redirect only. Pages, actions and uploads check the session against the database. */
export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") return NextResponse.next();

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (token && (await jwtSessionTokens.verify(token))) return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
