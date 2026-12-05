import { describe, expect, it } from "vitest";

import { toLongDate } from "./toLongDate";

describe("toLongDate()", () => {
  describe("given an ISO date and Polish", () => {
    it("writes the date out with the name of the month", () => {
      expect(toLongDate("2023-09-17", "pl")).toBe("17 września 2023");
    });
  });

  describe("given English", () => {
    it("writes the date in English", () => {
      expect(toLongDate("2023-09-01", "en")).toBe("September 1, 2023");
    });
  });

  describe("given the first day of a year", () => {
    it("keeps the day whatever the time zone of the machine", () => {
      expect(toLongDate("2024-01-01", "pl")).toBe("1 stycznia 2024");
    });
  });
});
