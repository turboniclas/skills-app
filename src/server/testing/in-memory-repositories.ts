import type { LocalDate } from "@/server/domain/local-date";
import type { Practice } from "@/server/domain/practice.entity";
import type { PracticeRepository } from "@/server/domain/practice.repository";
import type { Skill } from "@/server/domain/skill.entity";
import type { SkillRepository } from "@/server/domain/skill.repository";

export class InMemorySkillRepository implements SkillRepository {
  constructor(private readonly skills: Skill[] = []) {}

  async listActive(): Promise<Skill[]> {
    return [...this.skills];
  }
}

export class InMemoryPracticeRepository implements PracticeRepository {
  readonly practices: Practice[] = [];

  async findByDate(userId: string, date: LocalDate): Promise<Practice | null> {
    return this.practices.find((p) => p.userId === userId && p.practisedOn === date) ?? null;
  }

  async create(practice: Practice): Promise<void> {
    this.practices.push(practice);
  }

  async deleteByDate(userId: string, date: LocalDate): Promise<void> {
    const index = this.practices.findIndex((p) => p.userId === userId && p.practisedOn === date);
    if (index >= 0) this.practices.splice(index, 1);
  }
}

export function makeSkill(overrides: Partial<Skill> & Pick<Skill, "id" | "position">): Skill {
  return {
    title: `Skill ${overrides.id}`,
    summary: "Summary",
    steps: ["Step 1"],
    durationMinutes: 5,
    ...overrides,
  };
}
