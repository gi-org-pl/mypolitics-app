import { describe, expect, it } from "vitest";

import { toDateTime } from "./toDateTime";

describe("toDateTime()", () => {
  describe("given a moment in Polish", () => {
    it("writes the day with the month's name and the time", () => {
      expect(toDateTime("2026-12-05T13:03:00.000Z", "pl", "UTC")).toBe(
        "5 grudnia 2026 13:03",
      );
    });
  });

  describe("given a moment in English", () => {
    it("writes it the English way", () => {
      expect(toDateTime("2026-12-05T13:03:00.000Z", "en", "UTC")).toBe(
        "December 5, 2026 at 1:03 PM",
      );
    });
  });

  describe("given another time zone", () => {
    it("writes the time there", () => {
      expect(
        toDateTime("2026-12-05T13:03:00.000Z", "pl", "Europe/Warsaw"),
      ).toBe("5 grudnia 2026 14:03");
    });
  });

  describe("given something that is not a date", () => {
    it("returns it as it came", () => {
      expect(toDateTime("wczoraj", "pl")).toBe("wczoraj");
    });
  });
});
