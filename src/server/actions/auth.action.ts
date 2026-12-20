"use server";

import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getContainer } from "@/server/container";
import { requestLoginCodeSchema, verifyLoginCodeSchema } from "@/server/validation/auth.schema";

export type LoginState = {
  step: "email" | "code";
  email?: string;
  error?: string;
};

export async function requestLoginCode(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = requestLoginCodeSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { step: "email", error: parsed.error.issues[0]?.message };
  }

  const origin = (await headers()).get("origin") ?? "";
  const { auth } = await getContainer();
  const { error } = await auth.signInWithOtp({
    email: parsed.data.email,
    options: { shouldCreateUser: true, emailRedirectTo: `${origin}/auth/callback` },
  });
  if (error) {
    return { step: "email", error: "Die E-Mail konnte nicht gesendet werden. Versuch es gleich noch einmal." };
  }
  return { step: "code", email: parsed.data.email };
}

export async function verifyLoginCode(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = verifyLoginCodeSchema.safeParse({
    email: formData.get("email"),
    code: formData.get("code"),
  });
  const email = typeof formData.get("email") === "string" ? String(formData.get("email")) : undefined;
  if (!parsed.success) {
    return { step: "code", email, error: parsed.error.issues[0]?.message };
  }

  const { auth } = await getContainer();
  const { error } = await auth.verifyOtp({
    email: parsed.data.email,
    token: parsed.data.code,
    type: "email",
  });
  if (error) {
    return { step: "code", email, error: "Der Code stimmt nicht oder ist abgelaufen." };
  }
  redirect("/");
}

export async function signOut(): Promise<void> {
  const { auth } = await getContainer();
  await auth.signOut();
  redirect("/login");
}
