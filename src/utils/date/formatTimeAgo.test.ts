import { describe, expect, it } from "vitest";

import { formatTimeAgo } from "./formatTimeAgo";

const NOW = new Date("2026-12-06T12:00:00.000Z");
const ago = (seconds: number) =>
  new Date(NOW.getTime() - seconds * 1000).toISOString();

describe("formatTimeAgo()", () => {
  describe("given a moment minutes ago", () => {
    it("says the minutes in short words", () => {
      expect(formatTimeAgo(ago(5 * 60), NOW, "pl")).toBe("5 min temu");
    });
  });

  describe("given a moment under a minute ago", () => {
    it("says now", () => {
      expect(formatTimeAgo(ago(20), NOW, "pl")).toBe("teraz");
    });
  });

  describe("given a moment hours ago", () => {
    it("says the whole hours", () => {
      expect(formatTimeAgo(ago(2.5 * 60 * 60), NOW, "pl")).toBe("2 godz. temu");
    });
  });

  describe("given a moment a day ago", () => {
    it("says yesterday", () => {
      expect(formatTimeAgo(ago(26 * 60 * 60), NOW, "pl", "UTC")).toBe(
        "wczoraj",
      );
    });
  });

  describe("given a moment days ago", () => {
    it("says the days", () => {
      expect(formatTimeAgo(ago(3 * 24 * 60 * 60), NOW, "pl", "UTC")).toBe(
        "3 dni temu",
      );
    });
  });

  describe("given a moment months and years ago", () => {
    it("takes the largest whole unit", () => {
      expect(formatTimeAgo(ago(65 * 24 * 60 * 60), NOW, "en", "UTC")).toBe(
        "2 mo. ago",
      );
      expect(formatTimeAgo(ago(800 * 24 * 60 * 60), NOW, "en", "UTC")).toBe(
        "2 yr. ago",
      );
    });
  });

  describe("given a moment more than a day ago", () => {
    const agoInWarsaw = (from: string, to: string) =>
      formatTimeAgo(
        new Date(from).toISOString(),
        new Date(to),
        "pl",
        "Europe/Warsaw",
      );

    it.each([
      // The day before yesterday, less than 48 hours ago.
      ["2026-12-21T09:00+01:00", "2026-12-23T08:00+01:00", "przedwczoraj"],
      ["2026-12-21T23:59+01:00", "2026-12-23T00:10+01:00", "przedwczoraj"],
      ["2026-12-22T00:05+01:00", "2026-12-23T00:10+01:00", "wczoraj"],
      ["2026-12-22T00:05+01:00", "2026-12-23T23:55+01:00", "wczoraj"],
      // The day the clocks go back has 25 hours.
      ["2026-10-25T00:05+02:00", "2026-10-25T23:50+01:00", "dzisiaj"],
    ])("counts the days of the calendar from %s to %s", (from, to, text) => {
      expect(agoInWarsaw(from, to)).toBe(text);
    });

    it.each([
      ["2026-11-30T12:00+01:00", "2026-12-29T12:00+01:00", "29 dni temu"],
      ["2026-12-01T12:00+01:00", "2026-12-31T12:00+01:00", "30 dni temu"],
      ["2026-11-30T12:00+01:00", "2026-12-30T12:00+01:00", "w zeszłym mies."],
      ["2026-10-31T12:00+01:00", "2026-12-23T08:00+01:00", "1 mies. temu"],
      ["2026-10-23T12:00+02:00", "2026-12-23T18:00+01:00", "2 mies. temu"],
      ["2025-12-24T12:00+01:00", "2026-12-23T08:00+01:00", "11 mies. temu"],
    ])("counts the months of the calendar from %s to %s", (from, to, text) => {
      expect(agoInWarsaw(from, to)).toBe(text);
    });

    it.each([
      ["2025-12-23T12:00+01:00", "2026-12-23T18:00+01:00", "w zeszłym roku"],
      ["2024-12-31T12:00+01:00", "2026-12-23T08:00+01:00", "1 rok temu"],
      ["2024-12-23T12:00+01:00", "2026-12-23T18:00+01:00", "2 lata temu"],
    ])("counts the years of the calendar from %s to %s", (from, to, text) => {
      expect(agoInWarsaw(from, to)).toBe(text);
    });

    it("reads the calendar in the time zone of the reader", () => {
      const from = "2026-12-21T23:30:00.000Z";
      const now = new Date("2026-12-23T08:00:00.000Z");

      expect(formatTimeAgo(from, now, "pl", "Europe/Warsaw")).toBe("wczoraj");
      expect(formatTimeAgo(from, now, "pl", "UTC")).toBe("przedwczoraj");
    });
  });

  describe("given a moment in the future", () => {
    it("counts it as now", () => {
      expect(formatTimeAgo(ago(-120), NOW, "en")).toBe("now");
    });
  });

  describe("given a date that cannot be read", () => {
    it("gives an empty text instead of throwing", () => {
      expect(formatTimeAgo("not a date", NOW, "pl")).toBe("");
    });
  });
});
