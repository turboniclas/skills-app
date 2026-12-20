import { InvalidLocalDateError } from "./errors";

/** A calendar date without time, formatted as YYYY-MM-DD. */
export type LocalDate = string & { readonly __brand: "LocalDate" };

const LOCAL_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function parseLocalDate(value: string): LocalDate {
  const match = LOCAL_DATE_PATTERN.exec(value);
  if (!match) {
    throw new InvalidLocalDateError(`"${value}" is not a YYYY-MM-DD date.`);
  }
  const [, year, month, day] = match.map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() !== month - 1 ||
    utc.getUTCDate() !== day
  ) {
    throw new InvalidLocalDateError(`"${value}" is not a real calendar date.`);
  }
  return value as LocalDate;
}

/** The calendar date of `instant` in the given IANA time zone. */
export function toLocalDate(instant: Date, timeZone: string): LocalDate {
  // en-CA formats dates as YYYY-MM-DD.
  const formatted = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);
  return parseLocalDate(formatted);
}

/** Whole days since 1970-01-01. Used to rotate skills deterministically. */
export function dayNumber(date: LocalDate): number {
  const [year, month, day] = date.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / MS_PER_DAY);
}
