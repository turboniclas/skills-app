import "server-only";

import { pickSkillForDate } from "@/server/domain/daily-skill";
import { SkillAlreadyPractisedError, SkillNotTodaysError } from "@/server/domain/errors";
import type { LocalDate } from "@/server/domain/local-date";
import type { PracticeRepository } from "@/server/domain/practice.repository";
import type { SkillRepository } from "@/server/domain/skill.repository";

type Deps = {
  skills: SkillRepository;
  practices: PracticeRepository;
};

/** Marks today's skill as practised ("heute geübt"). */
export async function completeDailySkill(
  deps: Deps,
  input: { userId: string; skillId: string; today: LocalDate },
): Promise<void> {
  const todays = pickSkillForDate(await deps.skills.listActive(), input.today);
  if (todays.id !== input.skillId) {
    throw new SkillNotTodaysError();
  }
  if (await deps.practices.findByDate(input.userId, input.today)) {
    throw new SkillAlreadyPractisedError();
  }
  await deps.practices.create({
    userId: input.userId,
    skillId: input.skillId,
    practisedOn: input.today,
  });
}
