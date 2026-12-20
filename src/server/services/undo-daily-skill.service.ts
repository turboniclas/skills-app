import "server-only";

import { SkillNotPractisedError } from "@/server/domain/errors";
import type { LocalDate } from "@/server/domain/local-date";
import type { PracticeRepository } from "@/server/domain/practice.repository";

type Deps = {
  practices: PracticeRepository;
};

/** Removes today's "heute geübt" mark, e.g. after an accidental tap. */
export async function undoDailySkill(
  deps: Deps,
  input: { userId: string; today: LocalDate },
): Promise<void> {
  if (!(await deps.practices.findByDate(input.userId, input.today))) {
    throw new SkillNotPractisedError();
  }
  await deps.practices.deleteByDate(input.userId, input.today);
}
