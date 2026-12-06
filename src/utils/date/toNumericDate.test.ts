import { describe, expect, it } from "vitest";

import { toNumericDate } from "./toNumericDate";

describe("toNumericDate()", () => {
  describe("given an ISO date and Polish", () => {
    it("writes the day, the month and the year in digits with dots", () => {
      expect(toNumericDate("2025-05-23", "pl")).toBe("23.05.2025");
    });

    it("pads a single-digit day and month with a zero", () => {
      expect(toNumericDate("2023-10-03", "pl")).toBe("03.10.2023");
    });
  });

  describe("given English", () => {
    it("writes the date in the English order", () => {
      expect(toNumericDate("2025-05-23", "en")).toBe("05/23/2025");
    });
  });

  describe("given the first day of a year", () => {
    it("keeps the day whatever the time zone of the machine", () => {
      expect(toNumericDate("2024-01-01", "pl")).toBe("01.01.2024");
    });
  });
});
