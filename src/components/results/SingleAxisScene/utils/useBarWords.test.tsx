import { describe, expect, it } from "vitest";

import {
  AXIS_SOURCE,
  OTHER_AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { SCENE_SINGLE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useBarWords } from "./useBarWords";

const getWords = ({
  source = AXIS_SOURCE,
  marker = false,
  entry = SCENE_SINGLE_AXIS.entry,
}: {
  source?: ResultSource | null;
  marker?: number | false;
  entry?: typeof SCENE_SINGLE_AXIS.entry;
} = {}) =>
  renderHookWithI18n(() => useBarWords(entry, marker, source)).result.current;

describe("useBarWords()", () => {
  describe("given the person's own bar", () => {
    it("says its percent, and whose answers gave it", () => {
      expect(getWords()).toEqual({
        verdict: "44% możliwych punktów",
        rule: "Tyle dały Twoje odpowiedzi.",
      });
    });
  });

  describe("given a line on the bar", () => {
    it.each([
      [44, "Wynik sięga linii, dlatego nazwa ma kolor."],
      [60, "Wynik nie sięga linii, dlatego nazwa nie ma koloru."],
    ])("says what it does to the title: %d", (marker, rule) => {
      expect(getWords({ marker }).rule).toBe(
        `Tyle dały Twoje odpowiedzi. ${rule}`,
      );
    });

    it("says nothing of it where there is no title", () => {
      const { orientation, value } = SCENE_SINGLE_AXIS.entry;
      const entry = {
        orientation: { ...orientation, name: "", imageUrl: undefined },
        value,
      };

      expect(getWords({ marker: 60, entry }).rule).toBe(
        "Tyle dały Twoje odpowiedzi.",
      );
    });
  });

  describe("given a result that is not the reader's own", () => {
    it("speaks to nobody, and says when there are no answers", () => {
      expect(getWords({ source: OTHER_AXIS_SOURCE }).rule).toBe(
        "Tyle dały odpowiedzi.",
      );
      expect(getWords({ source: null }).rule).toBe("Tyle dały odpowiedzi.");
      expect(getWords({ source: UNANSWERED_AXIS_SOURCE }).rule).toBe(
        "Tyle dały odpowiedzi. Ten wynik nie ma zapisanych odpowiedzi.",
      );
    });
  });
});
