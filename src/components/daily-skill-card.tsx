import type { ReactNode } from "react";

import type { Skill } from "@/server/domain/skill.entity";

export function DailySkillCard({ skill, children }: { skill: Skill; children: ReactNode }) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-neutral-200 p-6 shadow-sm dark:border-neutral-800">
      <header className="flex flex-col gap-1">
        <p className="text-sm font-medium uppercase tracking-wide text-teal-700 dark:text-teal-400">
          Skill des Tages · {skill.durationMinutes} Min.
        </p>
        <h2 className="text-2xl font-semibold">{skill.title}</h2>
        <p className="text-neutral-600 dark:text-neutral-400">{skill.summary}</p>
      </header>
      {skill.steps.length > 0 && (
        <ol className="flex list-decimal flex-col gap-2 pl-5">
          {skill.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {children}
    </article>
  );
}
