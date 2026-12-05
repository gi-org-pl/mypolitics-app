import { describe, expect, it } from "vitest";

import { isCalendarDay } from "./isCalendarDay";

describe("isCalendarDay()", () => {
  describe("given a day written as YYYY-MM-DD", () => {
    it.each([
      "2023-09-17",
      "2024-02-29",
      "2026-12-31",
    ])("accepts %s", (text) => {
      expect(isCalendarDay(text)).toBe(true);
    });
  });

  describe("given a day that does not exist", () => {
    it.each([
      "2023-02-29",
      "2023-02-30",
      "2023-13-01",
      "2023-00-10",
    ])("rejects %s", (text) => {
      expect(isCalendarDay(text)).toBe(false);
    });
  });

  describe("given another way of writing a date", () => {
    it.each([
      "17.09.2023",
      "2023-9-17",
      "2023-09-17T10:00",
      "",
    ])("rejects %s", (text) => {
      expect(isCalendarDay(text)).toBe(false);
    });
  });
});
