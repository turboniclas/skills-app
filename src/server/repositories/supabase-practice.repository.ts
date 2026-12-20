import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/database.types";
import { parseLocalDate, type LocalDate } from "@/server/domain/local-date";
import type { Practice } from "@/server/domain/practice.entity";
import type { PracticeRepository } from "@/server/domain/practice.repository";

import { InfrastructureError } from "./infrastructure-error";

type PracticeRow = Database["public"]["Tables"]["daily_practices"]["Row"];

function toPractice(row: PracticeRow): Practice {
  return {
    userId: row.user_id,
    skillId: row.skill_id,
    practisedOn: parseLocalDate(row.practised_on),
  };
}

export class SupabasePracticeRepository implements PracticeRepository {
  constructor(private readonly db: SupabaseClient<Database>) {}

  async findByDate(userId: string, date: LocalDate): Promise<Practice | null> {
    const { data, error } = await this.db
      .from("daily_practices")
      .select("*")
      .eq("user_id", userId)
      .eq("practised_on", date)
      .maybeSingle();
    if (error) throw new InfrastructureError("daily_practices.findByDate", error);
    return data ? toPractice(data) : null;
  }

  async create(practice: Practice): Promise<void> {
    const { error } = await this.db.from("daily_practices").insert({
      user_id: practice.userId,
      skill_id: practice.skillId,
      practised_on: practice.practisedOn,
    });
    if (error) throw new InfrastructureError("daily_practices.create", error);
  }

  async deleteByDate(userId: string, date: LocalDate): Promise<void> {
    const { error } = await this.db
      .from("daily_practices")
      .delete()
      .eq("user_id", userId)
      .eq("practised_on", date);
    if (error) throw new InfrastructureError("daily_practices.deleteByDate", error);
  }
}
