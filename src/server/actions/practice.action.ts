"use server";

import "server-only";

import { revalidatePath } from "next/cache";

import { getContainer } from "@/server/container";
import { DomainError } from "@/server/domain/errors";
import { completeDailySkill } from "@/server/services/complete-daily-skill.service";
import { undoDailySkill } from "@/server/services/undo-daily-skill.service";
import { completeDailySkillSchema } from "@/server/validation/practice.schema";

import { domainErrorMessage, type ActionState } from "./action-state";

export async function markPractised(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const container = await getContainer();
  const userId = await container.requireUserId();
  const parsed = completeDailySkillSchema.safeParse({ skillId: formData.get("skillId") });
  if (!parsed.success) return { error: "Ungültige Anfrage." };

  try {
    await completeDailySkill(container.repositories, {
      userId,
      skillId: parsed.data.skillId,
      today: container.today(),
    });
  } catch (error) {
    if (error instanceof DomainError) return { error: domainErrorMessage(error) };
    throw error;
  }
  revalidatePath("/");
  return {};
}

export async function undoPractised(): Promise<ActionState> {
  const container = await getContainer();
  const userId = await container.requireUserId();

  try {
    await undoDailySkill(container.repositories, { userId, today: container.today() });
  } catch (error) {
    if (error instanceof DomainError) return { error: domainErrorMessage(error) };
    throw error;
  }
  revalidatePath("/");
  return {};
}
