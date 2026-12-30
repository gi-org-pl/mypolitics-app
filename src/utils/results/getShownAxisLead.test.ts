import { describe, expect, it } from "vitest";

import { getShownAxisLead } from "./getShownAxisLead";

describe("getShownAxisLead()", () => {
  describe("given sides that share the bar", () => {
    it("lets a side lead when its part of the bar is greater, 52% to 48%", () => {
      expect(getShownAxisLead(10.4, 9.6)).toBe("start");
    });

    it("calls a tie when the bar shows 50% on both sides", () => {
      expect(getShownAxisLead(51, 50)).toBeNull();
    });
  });

  describe("given sides that are read separately", () => {
    it("goes by the percent of each", () => {
      expect(getShownAxisLead(10.4, 9.6, "separate")).toBeNull();
      expect(getShownAxisLead(51, 50, "separate")).toBe("start");
    });
  });

  describe("given one side alone, or none", () => {
    it("lets the side with points lead", () => {
      expect(getShownAxisLead(undefined, 40)).toBe("end");
      expect(getShownAxisLead(0, 40)).toBe("end");
      expect(getShownAxisLead(0, 0)).toBeNull();
    });
  });
});
