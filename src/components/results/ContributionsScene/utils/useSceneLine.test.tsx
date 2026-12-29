import { describe, expect, it } from "vitest";

import {
  NOTHING_MOVED,
  RESULT_ARROWS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useSceneLine } from "./useSceneLine";

const [FIRST, , SECOND] = RESULT_ARROWS.map(({ categoryId }) => categoryId);

describe("useSceneLine", () => {
  it.each([
    ["nothing", [], "Suma tych przesunięć to Twoje miejsce."],
    ["one category", [SECOND], "Tu byłby wynik bez kategorii „Gospodarka”."],
    [
      "several categories",
      [FIRST, SECOND],
      "Tu byłby wynik bez tych kategorii.",
    ],
  ])("says what the point shows with %s left out", (_, leftOutIds, line) => {
    const { result } = renderHookWithI18n(() =>
      useSceneLine(RESULT_ARROWS, leftOutIds),
    );

    expect(result.current).toBe(line);
  });

  describe("given a result whose answers moved nothing", () => {
    it("says so", () => {
      const { result } = renderHookWithI18n(() =>
        useSceneLine(NOTHING_MOVED.arrows, []),
      );

      expect(result.current).toBe("Odpowiedzi prawie nie przesunęły pozycji.");
    });
  });
});
