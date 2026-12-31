import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { SESSION_LIFETIME_SECONDS } from "@/infrastructure/auth/jwt-session-tokens";
import { authUseCases } from "@/infrastructure/container";

import { SESSION_COOKIE } from "./session-cookie";

export const getAdmin = cache(async () => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? authUseCases.authenticate(token) : null;
});

/** Call first in every admin page and action. */
export async function requireAdmin() {
  return (await getAdmin()) ?? redirect("/admin/login");
}

export async function setSessionCookie(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    // Browsers drop secure cookies on plain http, which local development uses.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_LIFETIME_SECONDS,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}
