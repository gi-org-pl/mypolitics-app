import { describe, expect, it } from "vitest";

import { isFullAnswer } from "./isFullAnswer";

describe("isFullAnswer()", () => {
  describe("given the points of a question and what it could give", () => {
    it.each([
      [2, 2, true],
      [1, 2, false],
      [0, 2, false],
    ])(
      "returns whether it gave them all: %d of %d",
      (points, maximum, isFull) => {
        expect(isFullAnswer({ points, maximum })).toBe(isFull);
      },
    );
  });
});
