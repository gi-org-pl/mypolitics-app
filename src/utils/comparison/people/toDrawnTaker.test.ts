import { describe, expect, it } from "vitest";

import { PersonKind } from "@/types/comparison";

import { toDrawnTaker } from "./toDrawnTaker";

describe("toDrawnTaker()", () => {
  describe("given no person of a link", () => {
    it("draws the viewer by the word for you", () => {
      expect(toDrawnTaker("Ty")).toEqual({
        id: "taker",
        kind: PersonKind.Taker,
        name: "Ty",
      });
    });
  });

  describe("given a person of a link", () => {
    it("draws that person", () => {
      const linked = {
        id: "a",
        kind: PersonKind.Friend,
        name: "Znajomy A",
        color: "red",
      };

      expect(toDrawnTaker("Ty", linked)).toBe(linked);
    });
  });
});
