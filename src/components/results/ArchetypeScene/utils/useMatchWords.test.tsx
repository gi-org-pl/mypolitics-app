import { describe, expect, it } from "vitest";

import { UNANSWERED_RANKING_SOURCE } from "@/utils/module-scene/rankingSource.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useMatchWords } from "./useMatchWords";

const getWords = (value: number, isNamed: boolean) =>
  renderHookWithI18n(() =>
    useMatchWords(
      {
        orientation: createOrientation("lew", "Lew"),
        name: "Lew",
        value,
        place: 1,
        isTied: false,
      },
      isNamed,
      null,
    ),
  ).result.current;

describe("useMatchWords()", () => {
  describe("given a named character", () => {
    it.each([
      [84, "Od 80% dopasowanie jest pełne."],
      [68, "Od 50% dopasowanie jest częściowe."],
      [41, "Dopasowanie zaczyna się od 50%."],
    ])("says its place and what %s%% makes", (value, bandText) => {
      expect(getWords(value, true)).toEqual({
        verdict: "1. miejsce: Lew",
        rule: `Odpowiedzi dały ${value}% możliwych punktów. ${bandText}`,
      });
    });
  });

  describe("given a character the module does not name", () => {
    it("says there is no match, and who is the closest", () => {
      expect(getWords(41, false)).toEqual({
        verdict: "Brak dopasowania",
        rule: "Najbliżej: Lew, 41% możliwych punktów. Dopasowanie zaczyna się od 50%.",
      });
    });
  });

  describe("given a result without its answers", () => {
    it("says why there are none", () => {
      const { result } = renderHookWithI18n(() =>
        useMatchWords(
          {
            orientation: createOrientation("lew", "Lew"),
            name: "Lew",
            value: 68,
            place: 1,
            isTied: false,
          },
          true,
          UNANSWERED_RANKING_SOURCE,
        ),
      );

      expect(result.current.rule).toMatch(
        /Ten wynik nie ma zapisanych odpowiedzi\.$/,
      );
    });
  });
});
