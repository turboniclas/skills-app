import { NoSkillsAvailableError } from "./errors";
import { dayNumber, type LocalDate } from "./local-date";
import type { Skill } from "./skill.entity";

/**
 * Picks the skill of the day. Every user sees the same skill on the same day,
 * and the rotation walks through all skills in `position` order.
 */
export function pickSkillForDate(skills: readonly Skill[], date: LocalDate): Skill {
  if (skills.length === 0) {
    throw new NoSkillsAvailableError();
  }
  const ordered = [...skills].sort((a, b) => a.position - b.position);
  return ordered[dayNumber(date) % ordered.length];
}
