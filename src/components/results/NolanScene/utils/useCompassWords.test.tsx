import { describe, expect, it } from "vitest";

import {
  NOTHING_MOVED,
  RESULT_ARROWS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { COMPASS_SOURCE } from "@/utils/module-scene/compassSource.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useCompassWords } from "./useCompassWords";

const getWords = (input: Partial<Parameters<typeof useCompassWords>[0]> = {}) =>
  renderHookWithI18n(() =>
    useCompassWords({
      place: "Umiarkowana lewica",
      arrows: RESULT_ARROWS,
      source: null,
      ...input,
    }),
  ).result.current;

describe("useCompassWords()", () => {
  describe("given the whole result", () => {
    it("says its place, how the point got there and what moved it furthest", () => {
      expect(getWords()).toEqual({
        verdict: "Umiarkowana lewica",
        rule: "Punkt startuje w środku mapy, a odpowiedzi go przesuwają. Najdalej: Światopogląd.",
      });
    });

    it("speaks to the person on their own result", () => {
      expect(getWords({ source: COMPASS_SOURCE }).rule).toContain(
        "Twoje odpowiedzi go przesuwają",
      );
    });
  });

  describe("given a place with no name", () => {
    it("has a neutral heading", () => {
      expect(getWords({ place: "" }).verdict).toBe("Miejsce na kompasie");
    });
  });

  describe("given a result nothing moved", () => {
    it("names no category as the strongest", () => {
      expect(getWords({ arrows: NOTHING_MOVED.arrows }).rule).toBe(
        "Punkt startuje w środku mapy, a odpowiedzi go przesuwają.",
      );
    });
  });

  describe("given a picked category", () => {
    it("says how it moved the point", () => {
      expect(getWords({ category: RESULT_ARROWS[2] })).toEqual({
        verdict: "Gospodarka",
        rule: "Pytania z tej kategorii przesunęły punkt wyraźnie w lewo i lekko w dół.",
      });
    });

    it("says that it hardly did", () => {
      expect(getWords({ category: RESULT_ARROWS[1] }).rule).toBe(
        "Pytania z tej kategorii prawie nie przesunęły punktu.",
      );
    });
  });
});
