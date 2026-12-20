import { Suspense } from "react";

import { DailySkillCard } from "@/components/daily-skill-card";
import { PractisedToggle } from "@/components/practised-toggle";
import { signOut } from "@/server/actions/auth.action";
import { markPractised, undoPractised } from "@/server/actions/practice.action";
import { getContainer } from "@/server/container";
import { getTodaysSkill } from "@/server/services/get-todays-skill.service";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-4 py-8">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Skills</h1>
        <form action={signOut}>
          <button type="submit" className="text-sm text-neutral-500 underline">
            Abmelden
          </button>
        </form>
      </header>
      <Suspense fallback={<p className="text-neutral-500">Lade deinen Skill…</p>}>
        <TodaysSkill />
      </Suspense>
    </main>
  );
}

async function TodaysSkill() {
  const container = await getContainer();
  const userId = await container.requireUserId();
  const { skill, practisedToday } = await getTodaysSkill(container.repositories, {
    userId,
    today: container.today(),
  });

  return (
    <DailySkillCard skill={skill}>
      <PractisedToggle
        skillId={skill.id}
        practisedToday={practisedToday}
        markPractised={markPractised}
        undoPractised={undoPractised}
      />
    </DailySkillCard>
  );
}
