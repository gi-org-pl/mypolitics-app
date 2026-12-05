import { describe, expect, it } from "vitest";

import { readQuizDraft } from "@/utils/quiz-draft/read/readQuizDraft";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { surveyToQuizDraft } from "./surveyToQuizDraft";

const NOW = new Date("2026-12-05T12:00:00.000Z");

describe("surveyToQuizDraft()", () => {
  describe("given the live identity quiz as the app reads it", () => {
    const draft = surveyToQuizDraft({ pl: identityQuiz }, "pl", NOW);

    it("keeps the API's ids and records where it came from", () => {
      expect([draft.id, draft.source, draft.languages]).toEqual([
        identityQuiz.id,
        {
          kind: "api",
          ref: identityQuiz.id,
          importedAt: "2026-12-05T12:00:00.000Z",
        },
        { default: "pl", supported: ["pl"] },
      ]);
      expect(draft.questions).toHaveLength(identityQuiz.questions.length);
      expect(draft.orientations).toHaveLength(identityQuiz.orientations.length);
    });

    it("reads as a valid draft with no reference dropped", () => {
      const result = readQuizDraft(draft);

      expect(result.ok).toBe(true);
      expect(
        result.ok &&
          result.notices.filter(({ code }) => code !== "invalid-value"),
      ).toEqual([]);
    });

    it("keeps every weight exactly", () => {
      const apiWeights = identityQuiz.questions.flatMap(({ possibleAnswers }) =>
        possibleAnswers
          .filter(({ weight }) => weight > 0)
          .map(({ weight }) => weight),
      );
      const draftWeights = draft.questions.flatMap(({ answers }) =>
        answers.flatMap(({ config }) =>
          config
            .filter(({ key }) => key === "weight")
            .map(({ value }) => value),
        ),
      );

      expect(draftWeights).toEqual(apiWeights);
    });

    it("survives a JSON round trip unchanged", () => {
      expect(JSON.parse(JSON.stringify(draft))).toEqual(draft);
    });
  });

  describe("given a quiz in two languages", () => {
    it("lists the default language first and keeps both titles", () => {
      const draft = surveyToQuizDraft(
        { en: { ...identityQuiz, name: "Identity quiz" }, pl: identityQuiz },
        "pl",
        NOW,
      );

      expect(draft.languages.supported).toEqual(["pl", "en"]);
      expect(draft.copies.map(({ lang }) => lang).sort()).toEqual(["en", "pl"]);
    });
  });
  describe("given quiz settings at their defaults and a category in one language only", () => {
    it("keeps only what is set, and the texts that exist", () => {
      const [category] = identityQuiz.categories;
      const pl = {
        ...identityQuiz,
        averageFinishTime: 0,
        isOfficial: false,
        algorithm: undefined,
        categories: [{ ...category, weight: 0, isHidden: true }],
      };
      const en = { ...pl, categories: [] };
      const draft = surveyToQuizDraft({ pl, en }, "pl", NOW);

      expect(draft.config).toEqual([]);
      expect(draft.categories[0].config).toEqual([
        { key: "hidden", value: true },
      ]);
      expect(draft.categories[0].copies.map(({ lang }) => lang)).toEqual(
        category.name ? ["pl"] : [],
      );
    });
  });
});
