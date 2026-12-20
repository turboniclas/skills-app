import type { DomainError } from "@/server/domain/errors";

export type ActionState = {
  error?: string;
};

const MESSAGES: Record<string, string> = {
  SKILL_NOT_TODAYS: "Das ist nicht mehr der Skill von heute. Lade die Seite neu.",
  SKILL_ALREADY_PRACTISED: "Du hast heute schon geübt.",
  SKILL_NOT_PRACTISED: "Heute ist noch nichts abgehakt.",
  NO_SKILLS_AVAILABLE: "Gerade sind keine Skills verfügbar.",
};

export function domainErrorMessage(error: DomainError): string {
  return MESSAGES[error.code] ?? "Das hat nicht geklappt. Versuch es noch einmal.";
}
