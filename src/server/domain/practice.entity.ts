import type { LocalDate } from "./local-date";

/** A user marked a skill as practised on a given day. One per user and day. */
export type Practice = {
  userId: string;
  skillId: string;
  practisedOn: LocalDate;
};
