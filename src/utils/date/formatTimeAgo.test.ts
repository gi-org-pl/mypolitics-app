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
      expect(formatTimeAgo(ago(26 * 60 * 60), NOW, "pl")).toBe("wczoraj");
    });
  });

  describe("given a moment days ago", () => {
    it("says the days", () => {
      expect(formatTimeAgo(ago(3 * 24 * 60 * 60), NOW, "pl")).toBe(
        "3 dni temu",
      );
    });
  });

  describe("given a moment months and years ago", () => {
    it("takes the largest whole unit", () => {
      expect(formatTimeAgo(ago(65 * 24 * 60 * 60), NOW, "en")).toBe(
        "2 mo. ago",
      );
      expect(formatTimeAgo(ago(800 * 24 * 60 * 60), NOW, "en")).toBe(
        "2 yr. ago",
      );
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
