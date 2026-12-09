import { describe, expect, it } from "vitest";

import { formatCompactCount } from "./formatCompactCount";

describe("formatCompactCount()", () => {
  describe("given a count below a thousand", () => {
    it("writes the exact number", () => {
      expect(formatCompactCount(950, "pl")).toBe("950");
    });
  });

  describe("given thousands in Polish", () => {
    it("writes them short with a no-break space, rounded down", () => {
      expect(formatCompactCount(398_953, "pl")).toBe("398 tys.");
      expect(formatCompactCount(40_000, "pl")).toBe("40 tys.");
    });
  });

  describe("given millions", () => {
    it("keeps three digits, rounded down", () => {
      expect(formatCompactCount(1_549_999, "pl")).toBe("1,54 mln");
      expect(formatCompactCount(1_549_999, "en")).toBe("1.54M");
    });
  });

  describe("given thousands in English", () => {
    it("writes them the English way", () => {
      expect(formatCompactCount(543_377, "en")).toBe("543K");
    });
  });
});
