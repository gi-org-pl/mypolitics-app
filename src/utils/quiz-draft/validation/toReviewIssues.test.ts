import { describe, expect, it } from "vitest";

import { toReviewIssues } from "./toReviewIssues";

describe("toReviewIssues()", () => {
  describe("given what the API found at a send", () => {
    it.each([
      ["missing_translation", "review.translation"],
      ["default_language_not_supported", "review.language"],
      ["one_category", "review.categories"],
      ["category_outside_survey", "review.reference"],
      ["orientation_outside_survey", "review.reference"],
      ["a_code_added_later", "review.other"],
    ])("names %s as %s, never blocking the next send", (code, issueCode) => {
      expect(
        toReviewIssues([{ code, entity: "quiz", field: "defaultLanguage" }]),
      ).toEqual([{ code: issueCode, tab: "basics", blocking: false }]);
    });

    it.each([
      ["orientation", "basics"],
      ["category", "questions"],
      ["question", "questions"],
      ["module", "results"],
    ] as const)(
      "puts a problem of a %s on the %s tab, at it",
      (entity, tab) => {
        expect(
          toReviewIssues([
            { code: "missing_translation", entity, entityId: "e1", field: "x" },
          ]),
        ).toEqual([
          { code: "review.translation", tab, entityId: "e1", blocking: false },
        ]);
      },
    );

    it("puts a problem of the quiz's title at the title", () => {
      expect(
        toReviewIssues([
          { code: "missing_translation", entity: "quiz", field: "title" },
        ]),
      ).toEqual([
        {
          code: "review.translation",
          tab: "basics",
          entityId: "quiz.title",
          blocking: false,
        },
      ]);
    });
  });

  describe("given the same problem in several languages or fields", () => {
    it("lists it once per entity", () => {
      expect(
        toReviewIssues([
          {
            code: "missing_translation",
            entity: "question",
            entityId: "q1",
            field: "text",
          },
          {
            code: "missing_translation",
            entity: "question",
            entityId: "q1",
            field: "possibleAnswers",
          },
          {
            code: "missing_translation",
            entity: "question",
            entityId: "q2",
            field: "text",
          },
        ]),
      ).toHaveLength(2);
    });
  });
});
