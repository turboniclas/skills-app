import type { Skill } from "./skill.entity";

export interface SkillRepository {
  listActive(): Promise<Skill[]>;
}
