import type { ZodError } from "zod";

import type { FormState } from "@/presentation/lib/form-state";

export function field(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/** Returns null for malformed JSON, which then fails validation. */
export function jsonField(formData: FormData, name: string): unknown {
  try {
    return JSON.parse(field(formData, name));
  } catch {
    return null;
  }
}

/** Keyed by the last named part of the path, which matches the form field names. */
export function toFormState(error: ZodError): FormState {
  const errors: Record<string, string> = {};
  for (const { path, message } of error.issues) {
    const name = path[0] === "photos" ? "photos" : String(path.at(-1));
    errors[name] ??= message;
  }
  return { message: "Some fields need attention.", errors };
}
