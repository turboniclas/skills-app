"use client";

import { useActionState } from "react";

export type LoginFormState = {
  step: "email" | "code";
  email?: string;
  error?: string;
};

type LoginAction = (state: LoginFormState, formData: FormData) => Promise<LoginFormState>;

export function LoginForm({
  requestCode,
  verifyCode,
}: {
  requestCode: LoginAction;
  verifyCode: LoginAction;
}) {
  const [requestState, requestAction, requesting] = useActionState(requestCode, { step: "email" });
  const [verifyState, verifyAction, verifying] = useActionState(verifyCode, { step: "code" });

  if (requestState.step === "code" && requestState.email) {
    return (
      <form action={verifyAction} className="flex flex-col gap-3">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Wir haben dir eine E-Mail an <strong>{requestState.email}</strong> geschickt. Gib den
          6-stelligen Code ein oder tippe auf den Link in der Mail.
        </p>
        <input type="hidden" name="email" value={requestState.email} />
        <label className="flex flex-col gap-1 text-sm font-medium">
          Code
          <input
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            required
            autoFocus
            className="rounded-lg border border-neutral-300 px-3 py-2 text-lg tracking-widest dark:border-neutral-700 dark:bg-neutral-900"
          />
        </label>
        {verifyState.error && <p className="text-sm text-red-600">{verifyState.error}</p>}
        <button
          type="submit"
          disabled={verifying}
          className="rounded-lg bg-teal-700 px-4 py-2 font-medium text-white disabled:opacity-60"
        >
          {verifying ? "Prüfe…" : "Anmelden"}
        </button>
      </form>
    );
  }

  return (
    <form action={requestAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm font-medium">
        E-Mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={requestState.email}
          className="rounded-lg border border-neutral-300 px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900"
        />
      </label>
      {requestState.error && <p className="text-sm text-red-600">{requestState.error}</p>}
      <button
        type="submit"
        disabled={requesting}
        className="rounded-lg bg-teal-700 px-4 py-2 font-medium text-white disabled:opacity-60"
      >
        {requesting ? "Sende…" : "Login-Code schicken"}
      </button>
    </form>
  );
}
