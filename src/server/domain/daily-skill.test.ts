import { describe, expect, it } from "vitest";

import { makeSkill } from "@/server/testing/in-memory-repositories";

import { pickSkillForDate } from "./daily-skill";
import { NoSkillsAvailableError } from "./errors";
import { parseLocalDate } from "./local-date";

const skills = [
  makeSkill({ id: "c", position: 3 }),
  makeSkill({ id: "a", position: 1 }),
  makeSkill({ id: "b", position: 2 }),
];

describe("pickSkillForDate", () => {
  it("returns the same skill for the same day", () => {
    const day = parseLocalDate("2026-12-20");
    expect(pickSkillForDate(skills, day)).toEqual(pickSkillForDate(skills, day));
  });

  it("rotates through all skills in position order", () => {
    const ids = ["2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23"].map(
      (d) => pickSkillForDate(skills, parseLocalDate(d)).id,
    );
    expect(new Set(ids.slice(0, 3))).toEqual(new Set(["a", "b", "c"]));
    expect(ids[3]).toBe(ids[0]);
    const order = ["a", "b", "c"];
    expect(order.indexOf(ids[1])).toBe((order.indexOf(ids[0]) + 1) % 3);
  });

  it("throws when there are no skills", () => {
    expect(() => pickSkillForDate([], parseLocalDate("2026-12-20"))).toThrow(
      NoSkillsAvailableError,
    );
  });
});
