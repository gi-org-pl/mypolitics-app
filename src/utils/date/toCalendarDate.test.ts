import { describe, expect, it } from "vitest";

import { toCalendarDate } from "./toCalendarDate";

describe("toCalendarDate()", () => {
  describe("given a moment that is another day in another time zone", () => {
    it("gives the day of the time zone", () => {
      const moment = new Date("2026-12-31T23:30:00.000Z");

      expect(toCalendarDate(moment, "UTC")).toEqual({
        year: 2026,
        month: 12,
        day: 31,
      });
      expect(toCalendarDate(moment, "Europe/Warsaw")).toEqual({
        year: 2027,
        month: 1,
        day: 1,
      });
    });
  });

  describe("given no time zone", () => {
    it("gives the day of the reader's time zone", () => {
      const moment = new Date(2026, 11, 23, 0, 30);

      expect(toCalendarDate(moment)).toEqual({
        year: 2026,
        month: 12,
        day: 23,
      });
    });
  });
});
