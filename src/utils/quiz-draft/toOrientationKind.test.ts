import { describe, expect, it } from "vitest";

import { ORIENTATION_KINDS } from "@/constants/quiz-draft";

import { toOrientationKind } from "./toOrientationKind";

describe("toOrientationKind()", () => {
  describe("given a kind of the table", () => {
    it("returns it", () => {
      expect(toOrientationKind("character")).toBe("character");
    });
  });

  describe("given a kind the table does not know", () => {
    it("returns other", () => {
      expect(toOrientationKind("party")).toBe("other");
    });
  });

  describe("given a table with one more row", () => {
    it("knows the new kind without any other change", () => {
      const kinds = {
        ...ORIENTATION_KINDS,
        movement: { ...ORIENTATION_KINDS.other, icon: "flag" },
      };

      expect(toOrientationKind("movement", kinds)).toBe("movement");
    });
  });
});
