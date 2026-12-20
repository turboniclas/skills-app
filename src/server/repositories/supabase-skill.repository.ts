import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";
import type { Skill } from "@/server/domain/skill.entity";
import type { SkillRepository } from "@/server/domain/skill.repository";

import { InfrastructureError } from "./infrastructure-error";

type SkillRow = Database["public"]["Tables"]["skills"]["Row"];

function toSkill(row: SkillRow): Skill {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    steps: row.steps,
    durationMinutes: row.duration_minutes,
    position: row.position,
  };
}

export class SupabaseSkillRepository implements SkillRepository {
  constructor(private readonly db: SupabaseClient<Database>) {}

  async listActive(): Promise<Skill[]> {
    const { data, error } = await this.db
      .from("skills")
      .select("*")
      .eq("is_active", true)
      .order("position", { ascending: true });
    if (error) throw new InfrastructureError("skills.listActive", error);
    return data.map(toSkill);
  }
}
