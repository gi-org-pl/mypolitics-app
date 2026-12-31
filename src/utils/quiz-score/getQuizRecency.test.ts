import { describe, expect, it } from "vitest";

import { getQuizRecency } from "./getQuizRecency";

const NOW = Date.parse("2026-12-30T12:00:00.000Z");

describe("getQuizRecency()", () => {
  describe("given a quiz published within the last month", () => {
    it.each([
      ["2026-12-30T08:00:00.000Z", 1],
      ["2026-12-15T12:00:00.000Z", 0.5],
      ["2026-11-30T12:00:00.000Z", 0],
    ])("falls with its age in days (%s)", (publishedAt, recency) => {
      expect(getQuizRecency(publishedAt, NOW)).toBe(recency);
    });
  });

  describe("given an older quiz", () => {
    it("is 0, never less", () => {
      expect(getQuizRecency("2021-03-13T20:59:56.887Z", NOW)).toBe(0);
    });
  });

  describe("given a day still to come, by a clock that runs late", () => {
    it("is 1, never more", () => {
      expect(getQuizRecency("2027-01-02T00:00:00.000Z", NOW)).toBe(1);
    });
  });

  describe("given no day, or none that can be read", () => {
    it("is 0", () => {
      expect(getQuizRecency(undefined, NOW)).toBe(0);
      expect(getQuizRecency("soon", NOW)).toBe(0);
    });
  });
});
