"use server";

import { redirect } from "next/navigation";

import { field } from "@/app/admin/_lib/form-data";
import { clearSessionCookie, getAdmin, setSessionCookie } from "@/app/admin/_lib/session";
import { authUseCases } from "@/infrastructure/container";
import type { LoginState } from "@/presentation/lib/form-state";

export async function login(_: LoginState, formData: FormData): Promise<LoginState> {
  const email = field(formData, "email").slice(0, 254);
  const password = field(formData, "password").slice(0, 1024);
  if (!email || !password) return { email, message: "Enter your email and password." };

  const result = await authUseCases.login(email, password);
  if (!result.ok) {
    return {
      email,
      message:
        result.reason === "throttled"
          ? "Too many attempts. Try again in 15 minutes."
          : "That email and password don't match.",
    };
  }

  await setSessionCookie(result.token);
  redirect("/admin/products");
}

export async function logout() {
  const admin = await getAdmin();
  if (admin) await authUseCases.logout(admin.id);
  await clearSessionCookie();
  redirect("/admin/login");
}
