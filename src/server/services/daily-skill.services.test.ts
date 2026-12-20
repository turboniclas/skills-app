import { beforeEach, describe, expect, it } from "vitest";

import { pickSkillForDate } from "@/server/domain/daily-skill";
import {
  SkillAlreadyPractisedError,
  SkillNotPractisedError,
  SkillNotTodaysError,
} from "@/server/domain/errors";
import { parseLocalDate } from "@/server/domain/local-date";
import {
  InMemoryPracticeRepository,
  InMemorySkillRepository,
  makeSkill,
} from "@/server/testing/in-memory-repositories";

import { completeDailySkill } from "./complete-daily-skill.service";
import { getTodaysSkill } from "./get-todays-skill.service";
import { undoDailySkill } from "./undo-daily-skill.service";

const today = parseLocalDate("2026-12-20");
const tomorrow = parseLocalDate("2026-12-21");
const allSkills = [makeSkill({ id: "a", position: 1 }), makeSkill({ id: "b", position: 2 })];
const todaysSkillId = pickSkillForDate(allSkills, today).id;
const otherSkillId = allSkills.find((s) => s.id !== todaysSkillId)?.id ?? "";

let deps: { skills: InMemorySkillRepository; practices: InMemoryPracticeRepository };

beforeEach(() => {
  deps = {
    skills: new InMemorySkillRepository(allSkills),
    practices: new InMemoryPracticeRepository(),
  };
});

describe("getTodaysSkill", () => {
  it("returns today's skill, not yet practised", async () => {
    const result = await getTodaysSkill(deps, { userId: "u1", today });
    expect(result.skill.id).toBe(todaysSkillId);
    expect(result.practisedToday).toBe(false);
  });

  it("reports practisedToday after completing", async () => {
    await completeDailySkill(deps, { userId: "u1", skillId: todaysSkillId, today });
    expect((await getTodaysSkill(deps, { userId: "u1", today })).practisedToday).toBe(true);
    expect((await getTodaysSkill(deps, { userId: "u2", today })).practisedToday).toBe(false);
    expect((await getTodaysSkill(deps, { userId: "u1", today: tomorrow })).practisedToday).toBe(
      false,
    );
  });
});

describe("completeDailySkill", () => {
  it("stores a practice for today", async () => {
    await completeDailySkill(deps, { userId: "u1", skillId: todaysSkillId, today });
    expect(deps.practices.practices).toEqual([
      { userId: "u1", skillId: todaysSkillId, practisedOn: today },
    ]);
  });

  it("rejects a skill that is not today's", async () => {
    await expect(
      completeDailySkill(deps, { userId: "u1", skillId: otherSkillId, today }),
    ).rejects.toThrow(SkillNotTodaysError);
  });

  it("rejects completing twice on the same day", async () => {
    await completeDailySkill(deps, { userId: "u1", skillId: todaysSkillId, today });
    await expect(
      completeDailySkill(deps, { userId: "u1", skillId: todaysSkillId, today }),
    ).rejects.toThrow(SkillAlreadyPractisedError);
  });
});

describe("undoDailySkill", () => {
  it("removes today's practice", async () => {
    await completeDailySkill(deps, { userId: "u1", skillId: todaysSkillId, today });
    await undoDailySkill(deps, { userId: "u1", today });
    expect(deps.practices.practices).toEqual([]);
  });

  it("rejects when nothing was practised", async () => {
    await expect(undoDailySkill(deps, { userId: "u1", today })).rejects.toThrow(
      SkillNotPractisedError,
    );
  });
});
