import { describe, expect, it } from "vitest";

import { isAlreadyPlaced } from "./isAlreadyPlaced";

const pill = {
  kind: "orientation",
  orientationId: "a",
  label: "Rowerzysta",
} as const;
const slot = (orientationIds?: string[]) =>
  ({
    kind: "slot",
    targetId: "answer-1",
    label: "Zgadzam się",
    orientationIds,
  }) as const;

describe("isAlreadyPlaced()", () => {
  describe("given an orientation over a slot that holds it", () => {
    it("is placed already", () => {
      expect(isAlreadyPlaced(pill, slot(["b", "a"]))).toBe(true);
    });
  });

  describe("given an orientation over a slot without it, or one that lists nothing", () => {
    it("is not placed yet", () => {
      expect(isAlreadyPlaced(pill, slot(["b"]))).toBe(false);
      expect(isAlreadyPlaced(pill, slot())).toBe(false);
    });
  });

  describe("given a list item, or nothing dragged or below", () => {
    it("is not an orientation in a slot", () => {
      const item = {
        kind: "item",
        listId: "questions",
        itemId: "a",
        label: "a",
      } as const;

      expect(isAlreadyPlaced(item, slot(["a"]))).toBe(false);
      expect(isAlreadyPlaced(pill, item)).toBe(false);
      expect(isAlreadyPlaced(undefined, slot(["a"]))).toBe(false);
      expect(isAlreadyPlaced(pill, undefined)).toBe(false);
    });
  });
});
