export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class InvalidLocalDateError extends DomainError {
  readonly code = "INVALID_LOCAL_DATE";
}

export class NoSkillsAvailableError extends DomainError {
  readonly code = "NO_SKILLS_AVAILABLE";

  constructor() {
    super("There are no active skills to practise.");
  }
}

export class SkillNotTodaysError extends DomainError {
  readonly code = "SKILL_NOT_TODAYS";

  constructor() {
    super("Only today's skill can be marked as practised.");
  }
}

export class SkillAlreadyPractisedError extends DomainError {
  readonly code = "SKILL_ALREADY_PRACTISED";

  constructor() {
    super("Today's skill is already marked as practised.");
  }
}

export class SkillNotPractisedError extends DomainError {
  readonly code = "SKILL_NOT_PRACTISED";

  constructor() {
    super("Today's skill is not marked as practised.");
  }
}
