import { describe, expect, it } from "vitest";

import { toKnownStep } from "./toKnownStep";

describe("toKnownStep()", () => {
  describe("given a step of the table", () => {
    it("keeps it", () => {
      expect(toKnownStep("agree")).toBe("agree");
    });
  });

  describe("given no step or one the table does not know", () => {
    it("returns null", () => {
      expect(toKnownStep(null)).toBeNull();
      expect(toKnownStep("neutral")).toBeNull();
    });
  });
});
