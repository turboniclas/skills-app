import "server-only";

import { pickSkillForDate } from "@/server/domain/daily-skill";
import type { LocalDate } from "@/server/domain/local-date";
import type { PracticeRepository } from "@/server/domain/practice.repository";
import type { Skill } from "@/server/domain/skill.entity";
import type { SkillRepository } from "@/server/domain/skill.repository";

export type TodaysSkill = {
  skill: Skill;
  date: LocalDate;
  practisedToday: boolean;
};

type Deps = {
  skills: SkillRepository;
  practices: PracticeRepository;
};

export async function getTodaysSkill(
  deps: Deps,
  input: { userId: string; today: LocalDate },
): Promise<TodaysSkill> {
  const [skills, practice] = await Promise.all([
    deps.skills.listActive(),
    deps.practices.findByDate(input.userId, input.today),
  ]);
  return {
    skill: pickSkillForDate(skills, input.today),
    date: input.today,
    practisedToday: practice !== null,
  };
}
