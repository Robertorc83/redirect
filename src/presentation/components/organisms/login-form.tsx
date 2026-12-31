"use client";

import { useActionState } from "react";

import { Button } from "@/presentation/components/atoms/button";
import { Input } from "@/presentation/components/atoms/control";
import { FormField } from "@/presentation/components/molecules/form-field";
import type { LoginState } from "@/presentation/lib/form-state";

interface LoginFormProps {
  action: (state: LoginState, formData: FormData) => Promise<LoginState>;
}

export function LoginForm({ action }: LoginFormProps) {
  const [state, dispatch, pending] = useActionState(action, {});

  return (
    <form action={dispatch} className="grid gap-5 rounded-card bg-surface p-6">
      <FormField name="email" label="Email">
        {(control) => (
          <Input
            {...control}
            type="email"
            autoComplete="username"
            defaultValue={state.email}
            required
          />
        )}
      </FormField>
      <FormField name="password" label="Password">
        {(control) => (
          <Input {...control} type="password" autoComplete="current-password" required />
        )}
      </FormField>
      {state.message && (
        <p role="alert" className="font-semibold text-red-800">
          {state.message}
        </p>
      )}
      <Button type="submit" disabled={pending}>
        {pending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
