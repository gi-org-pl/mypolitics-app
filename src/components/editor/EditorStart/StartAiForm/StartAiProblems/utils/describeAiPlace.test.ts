import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { describeAiPlace } from "./describeAiPlace";

describe("describeAiPlace()", () => {
  describe("given no place", () => {
    it("names the quiz itself", () => {
      expect(describeAiPlace(undefined, i18n)).toBe("Quiz");
    });
  });

  describe("given an item of a list", () => {
    it.each([
      ["orientations", "Orientacja 1"],
      ["categories", "Kategoria 1"],
      ["questions", "Pytanie 1"],
      ["axes", "Oś 1"],
      ["resultModules", "Moduł wyników 1"],
    ] as const)("names an item of %s, counting from 1", (list, name) => {
      expect(describeAiPlace({ list, index: 0 }, i18n)).toBe(name);
    });
  });

  describe("given an answer of a question", () => {
    it("names the question and the answer, counting from 1", () => {
      expect(
        describeAiPlace({ list: "questions", index: 2, answer: 1 }, i18n),
      ).toBe("Pytanie 3, odpowiedź 2");
    });
  });
});
