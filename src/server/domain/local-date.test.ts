import { describe, expect, it } from "vitest";

import { InvalidLocalDateError } from "./errors";
import { dayNumber, parseLocalDate, toLocalDate } from "./local-date";

describe("parseLocalDate", () => {
  it("accepts a valid date", () => {
    expect(parseLocalDate("2026-12-20")).toBe("2026-12-20");
  });

  it.each(["2026-2-1", "20.12.2026", "2026-02-30", ""])("rejects %j", (value) => {
    expect(() => parseLocalDate(value)).toThrow(InvalidLocalDateError);
  });
});

describe("toLocalDate", () => {
  it("uses the given time zone, not UTC", () => {
    const lateEveningUtc = new Date("2026-12-20T23:30:00Z");
    expect(toLocalDate(lateEveningUtc, "UTC")).toBe("2026-12-20");
    expect(toLocalDate(lateEveningUtc, "Europe/Berlin")).toBe("2026-12-21");
  });
});

describe("dayNumber", () => {
  it("counts consecutive days", () => {
    expect(dayNumber(parseLocalDate("1970-01-01"))).toBe(0);
    expect(dayNumber(parseLocalDate("2026-12-21")) - dayNumber(parseLocalDate("2026-12-20"))).toBe(1);
  });
});
