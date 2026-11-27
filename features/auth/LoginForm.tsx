"use client";

import { useActionState, useState } from "react";
import { LockKeyhole } from "lucide-react";
import Button from "@/components/ui/Button";
import { loginAction } from "@/features/auth/actions";
import { loginSchema } from "@/features/auth/schemas";
import { idleState } from "@/types/action";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, idleState);
  const [password, setPassword] = useState("");
  const [clientError, setClientError] = useState<string | null>(null);

  const fieldError = clientError ?? state.fieldErrors?.password?.[0];

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={(event) => {
        const result = loginSchema.safeParse({ password });
        if (!result.success) {
          event.preventDefault();
          setClientError(result.error.issues[0].message);
          return;
        }
        setClientError(null);
      }}
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-sm text-ivory">
          Admin password
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? "password-error" : undefined}
            className="h-11 w-full rounded-md border border-ivory/15 bg-charcoal pl-10 pr-3 text-ivory outline-none transition-colors placeholder:text-muted focus:border-gold"
          />
        </div>
        {fieldError ? (
          <p id="password-error" className="text-sm text-danger">
            {fieldError}
          </p>
        ) : null}
      </div>
      {state.status === "error" && !fieldError ? (
        <p
          role="alert"
          className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {state.message}
        </p>
      ) : null}
      <Button type="submit" loading={pending}>
        Sign in
      </Button>
    </form>
  );
}
