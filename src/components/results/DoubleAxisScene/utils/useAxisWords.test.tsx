import { describe, expect, it } from "vitest";

import type { AxisScale } from "@/types/axis";
import type { PoleValues } from "@/types/module-scene";
import {
  AXIS_SOURCE,
  OTHER_AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useAxisWords } from "./useAxisWords";

const NAMES = { start: "Lewa", end: "Prawa" };

const getWords = (
  own: PoleValues,
  source: ResultSource | null = AXIS_SOURCE,
  scale?: AxisScale,
) =>
  renderHookWithI18n(() => useAxisWords({ names: NAMES, own, scale, source }))
    .result.current;

describe("useAxisWords()", () => {
  describe("given points on both sides", () => {
    it("names the side that leads, and says the bar is a proportion", () => {
      expect(getWords({ start: 38, end: 69 })).toEqual({
        verdict: "Przewaga: Prawa",
        rule: "Twoje odpowiedzi dały punkty obu stronom. Pasek pokazuje proporcję między nimi.",
      });
    });

    it("says that each side is counted on its own only on a separate scale", () => {
      expect(getWords({ start: 70, end: 69 }, AXIS_SOURCE, "separate")).toEqual(
        {
          verdict: "Przewaga: Lewa",
          rule: "Twoje odpowiedzi dały punkty obu stronom. Każda strona liczy się osobno, więc procenty nie muszą dać razem 100%.",
        },
      );
    });

    it("calls equal sides a tie", () => {
      expect(getWords({ start: 40, end: 40 }).verdict).toBe("Remis");
      expect(getWords({ start: 51, end: 50 }).verdict).toBe("Remis");
    });
  });

  describe("given points on one side alone, or on none", () => {
    it("says so", () => {
      expect(getWords({ start: 0, end: 60 })).toEqual({
        verdict: "Przewaga: Prawa",
        rule: "Twoje odpowiedzi dały punkty tylko jednej stronie.",
      });
      expect(getWords({ start: 0, end: 0 })).toEqual({
        verdict: "Brak punktów",
        rule: "Twoje odpowiedzi nie dały punktów żadnej stronie.",
      });
    });
  });

  describe("given a result that is not the reader's own", () => {
    it.each([
      [
        { start: 38, end: 69 },
        "Odpowiedzi dały punkty obu stronom. Pasek pokazuje proporcję między nimi.",
      ],
      [{ start: 38, end: 0 }, "Odpowiedzi dały punkty tylko jednej stronie."],
      [{ start: 0, end: 0 }, "Odpowiedzi nie dały punktów żadnej stronie."],
    ])("speaks to nobody: %j", (own, rule) => {
      expect(getWords(own, OTHER_AXIS_SOURCE).rule).toBe(rule);
      expect(getWords(own, null).rule).toBe(rule);
    });
  });

  describe("given a result without answers", () => {
    it("adds why there are none", () => {
      expect(getWords({ start: 38, end: 0 }, UNANSWERED_AXIS_SOURCE).rule).toBe(
        "Odpowiedzi dały punkty tylko jednej stronie. Ten wynik nie ma zapisanych odpowiedzi.",
      );
    });
  });
});
