import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useMoveWords } from "./useMoveWords";

const getWords = (x: number, y: number) =>
  renderHookWithI18n(() => useMoveWords()).result.current({ x, y });

describe("useMoveWords()", () => {
  it.each([
    [0.2, 0, "w prawo", 0],
    [0, 0.2, "w górę", -90],
    [0, -0.2, "w dół", 90],
    [-0.2, -0.2, "w lewo i w dół", 135],
    [0.2, 0.2, "w prawo i w górę", -45],
  ])("says where a move of %s, %s goes", (x, y, effect, angle) => {
    const words = getWords(x, y);

    expect(words.effect).toBe(effect);
    expect(words.effectAngle).toBeCloseTo(angle);
  });

  describe("given a move that hardly leans to one side", () => {
    it("names the stronger direction alone", () => {
      expect(getWords(-0.2, 0.05).effect).toBe("w lewo");
    });
  });

  describe("given an answer that moved nothing", () => {
    it("has neither words nor an arrow", () => {
      expect(getWords(0, 0)).toEqual({});
    });
  });
});
