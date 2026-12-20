import "server-only";

import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { toLocalDate } from "@/server/domain/local-date";
import { SupabasePracticeRepository } from "@/server/repositories/supabase-practice.repository";
import { SupabaseSkillRepository } from "@/server/repositories/supabase-skill.repository";

/** All users share one calendar day for now (MVP). */
export const APP_TIME_ZONE = "Europe/Berlin";

/** Per-request wiring of repositories, auth and clock. Tests use in-memory fakes instead. */
export async function getContainer() {
  const db = await createSupabaseServerClient();

  return {
    repositories: {
      skills: new SupabaseSkillRepository(db),
      practices: new SupabasePracticeRepository(db),
    },
    auth: db.auth,
    today: () => toLocalDate(new Date(), APP_TIME_ZONE),
    /** The signed-in user's id. Redirects to /login when signed out. */
    async requireUserId(): Promise<string> {
      const { data } = await db.auth.getClaims();
      const userId = data?.claims?.sub;
      if (!userId) redirect("/login");
      return userId;
    },
  };
}
