import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { AiReplyProblemCode } from "@/types/ai-authoring";

import { describeAiProblem } from "./describeAiProblem";

const ANSWER = { list: "questions" as const, index: 2, answer: 1 };

describe("describeAiProblem()", () => {
  describe("given a problem of the whole reply", () => {
    it.each([
      ["empty", "Wklej odpowiedź AI."],
      ["too-large", "Ten tekst jest za długi, by był quizem."],
      ["no-json", "W tej odpowiedzi nie ma quizu zapisanego w JSON."],
      ["not-json", "Zapis JSON w tej odpowiedzi jest uszkodzony albo ucięty."],
      ["not-a-quiz", "To nie jest quiz w formacie edytora."],
    ] as const)("says %s as a sentence", (code, sentence) => {
      expect(describeAiProblem({ code }, i18n)).toBe(sentence);
    });

    it("names the version of a newer quiz", () => {
      expect(
        describeAiProblem({ code: "newer-version", value: "2" }, i18n),
      ).toBe("Ten quiz zapisano w nowszej wersji formatu (2), niż zna edytor.");
    });
  });

  describe("given a problem of a part", () => {
    it.each([
      [
        "unknown-orientation",
        "effects",
        "Pytanie 3, odpowiedź 2: effects wskazuje orientację „tramwaje”, której nie ma w quizie",
      ],
      [
        "unknown-category",
        "categoryId",
        "Pytanie 3, odpowiedź 2: categoryId wskazuje kategorię „tramwaje”, której nie ma w quizie",
      ],
      [
        "unknown-axis",
        "axisIds",
        "Pytanie 3, odpowiedź 2: axisIds wskazuje oś „tramwaje”, której nie ma w quizie",
      ],
      [
        "unknown-value",
        "step",
        "Pytanie 3, odpowiedź 2: step ma nieznaną wartość „tramwaje”",
      ],
      [
        "invalid-field",
        "weight",
        "Pytanie 3, odpowiedź 2: weight ma złą wartość: tramwaje",
      ],
      [
        "duplicate-id",
        "id",
        "Pytanie 3, odpowiedź 2: id „tramwaje” się powtarza",
      ],
    ] as const)(
      "names the place, the field and the value: %s",
      (code, field, text) => {
        expect(
          describeAiProblem(
            { code, place: ANSWER, field, value: "tramwaje" },
            i18n,
          ),
        ).toBe(text);
      },
    );

    it("says a list that is not a list on the quiz", () => {
      expect(
        describeAiProblem(
          { code: "not-a-quiz", field: "questions", value: "{}" },
          i18n,
        ),
      ).toBe("Quiz: pole „questions” nie jest listą");
    });

    it("quotes a part written wrong as a whole", () => {
      expect(
        describeAiProblem(
          {
            code: "invalid-field",
            place: { list: "axes", index: 0 },
            value: "Transport",
          },
          i18n,
        ),
      ).toBe("Oś 1: zły zapis: Transport");
    });
  });

  describe("given a code of the whole reply on a part", () => {
    it.each([
      ["empty", "brak treści"],
      ["too-large", "za długi tekst"],
      ["no-json", "brak zapisu JSON"],
      ["not-json", "uszkodzony zapis JSON"],
      ["newer-version", "nowsza wersja formatu (3)"],
    ] as const)("still names what is wrong: %s", (code, text) => {
      expect(
        describeAiProblem(
          {
            code: code as AiReplyProblemCode,
            place: { list: "orientations", index: 0 },
            field: "kind",
            value: "3",
          },
          i18n,
        ),
      ).toBe(`Orientacja 1: ${text}`);
    });
  });
});
