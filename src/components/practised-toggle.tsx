"use client";

import { useActionState } from "react";

export type PractisedToggleState = {
  error?: string;
};

export function PractisedToggle({
  skillId,
  practisedToday,
  markPractised,
  undoPractised,
}: {
  skillId: string;
  practisedToday: boolean;
  markPractised: (state: PractisedToggleState, formData: FormData) => Promise<PractisedToggleState>;
  undoPractised: (state: PractisedToggleState) => Promise<PractisedToggleState>;
}) {
  const [markState, markAction, marking] = useActionState(markPractised, {});
  const [undoState, undoAction, undoing] = useActionState(undoPractised, {});
  const error = practisedToday ? undoState.error : markState.error;

  return (
    <div className="flex flex-col gap-2">
      {practisedToday ? (
        <form action={undoAction} className="flex flex-col gap-2">
          <p className="flex items-center gap-2 rounded-lg bg-teal-50 px-4 py-3 font-medium text-teal-800 dark:bg-teal-950 dark:text-teal-200">
            <span aria-hidden>✓</span> Heute geübt. Stark!
          </p>
          <button
            type="submit"
            disabled={undoing}
            className="self-start text-sm text-neutral-500 underline disabled:opacity-60"
          >
            Rückgängig
          </button>
        </form>
      ) : (
        <form action={markAction}>
          <input type="hidden" name="skillId" value={skillId} />
          <button
            type="submit"
            disabled={marking}
            className="w-full rounded-lg bg-teal-700 px-4 py-3 text-lg font-medium text-white disabled:opacity-60"
          >
            {marking ? "Speichere…" : "Heute geübt"}
          </button>
        </form>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
