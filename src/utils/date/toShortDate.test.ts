import { describe, expect, it } from "vitest";

import { toShortDate } from "./toShortDate";

describe("toShortDate()", () => {
  describe("given a bare date and Polish", () => {
    it("writes it in digits, the same day in every time zone", () => {
      expect(toShortDate("2026-10-01", "pl")).toBe("1.10.2026");
    });
  });

  describe("given English", () => {
    it("writes it the English way", () => {
      expect(toShortDate("2026-10-01", "en")).toBe("10/1/2026");
    });
  });

  describe("given a moment", () => {
    it("writes the day it was", () => {
      expect(toShortDate("2026-10-01T12:00:00Z", "pl")).toBe("1.10.2026");
    });
  });

  describe("given something that is not a date", () => {
    it.each(["", "soon", "2026-13-45"])("writes nothing for %j", (value) => {
      expect(toShortDate(value, "pl")).toBeUndefined();
    });
  });
});
