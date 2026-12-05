import { describe, expect, it } from "vitest";

import type { SurveyQuestion } from "@/types/survey";

import { toDraftQuestion } from "./toDraftQuestion";

const A = "00000000-0000-4000-8000-0000000000a1";
const B = "00000000-0000-4000-8000-0000000000b1";
const scale: SurveyQuestion = {
  id: "00000000-0000-4000-8000-0000000000d1",
  categoryId: "00000000-0000-4000-8000-0000000000c1",
  text: "Pytanie",
  answerType: "agree-or-disagree",
  possibleAnswers: [
    {
      id: "00000000-0000-4000-8000-0000000000e1",
      text: "Zdecydowanie za",
      weight: 6,
      orientationIds: [A, B],
    },
    {
      id: "00000000-0000-4000-8000-0000000000e2",
      text: "Coś innego",
      weight: 1,
      orientationIds: [],
    },
    {
      id: "00000000-0000-4000-8000-0000000000e3",
      text: "Przeciw",
      weight: 0,
      orientationIds: [A],
    },
  ],
};

describe("toDraftQuestion()", () => {
  describe("given a scale question", () => {
    it("keeps weights exactly, reads steps from the text, and leaves others custom", () => {
      const draft = toDraftQuestion({ pl: scale }, "pl", 2);

      expect([draft.position, draft.categoryId, draft.copies]).toEqual([
        2,
        scale.categoryId,
        [{ key: "text", lang: "pl", value: "Pytanie" }],
      ]);
      expect(
        draft.answers.map(({ effects, config }) => [effects, config]),
      ).toEqual([
        [
          [
            { orientationId: A, weight: 6 },
            { orientationId: B, weight: 6 },
          ],
          [
            { key: "step", value: "agree_strongly" },
            { key: "weight", value: 6 },
          ],
        ],
        [[], [{ key: "weight", value: 1 }]],
        [[], [{ key: "step", value: "disagree" }]],
      ]);
    });
  });

  describe("given a question in two languages, without a category", () => {
    it("keeps each language's texts", () => {
      const en = {
        ...scale,
        text: "Question",
        possibleAnswers: scale.possibleAnswers.map((answer) => ({
          ...answer,
          text: `${answer.text} (en)`,
        })),
      };
      const draft = toDraftQuestion(
        { pl: { ...scale, categoryId: undefined }, en },
        "pl",
        0,
      );

      expect(draft.categoryId).toBeNull();
      expect(draft.copies.map(({ lang }) => lang)).toEqual(["pl", "en"]);
      expect(draft.answers[0].copies.map(({ lang }) => lang)).toEqual([
        "pl",
        "en",
      ]);
    });
  });
});
