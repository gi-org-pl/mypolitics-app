import { describe, expect, it } from "vitest";

import { getFinishMinutes } from "./getFinishMinutes";

describe("getFinishMinutes()", () => {
  describe("given a time in minutes", () => {
    it("rounds it to whole minutes, at least one", () => {
      expect(getFinishMinutes(15)).toBe(15);
      expect(getFinishMinutes(14.6)).toBe(15);
      expect(getFinishMinutes(0.2)).toBe(1);
    });
  });

  describe("given no time", () => {
    it("returns nothing", () => {
      expect(getFinishMinutes()).toBeUndefined();
      expect(getFinishMinutes(0)).toBeUndefined();
    });
  });
});
