import { describe, expect, it } from "vitest";

import type { PublicationLink } from "@/types/survey-publish";

import { toDraftReviewProblems } from "./toDraftReviewProblems";

const link: PublicationLink = {
  draftId: "d1",
  surveyId: "s1",
  status: "draft",
  isPublic: false,
  sent: null,
  ids: { c1: "api-c1", o1: "api-o1" },
  questionIds: { q1: "api-q1" },
  sectionIds: { m1: "api-m1" },
  orphanedSurveyIds: [],
};

describe("toDraftReviewProblems()", () => {
  describe("given problems of the survey's own fields", () => {
    it.each([
      ["title.en", "title"],
      ["description.pl", "description"],
      ["defaultLanguage", "defaultLanguage"],
    ])("names %s as the quiz's %s", (path, field) => {
      expect(
        toDraftReviewProblems([{ code: "missing_translation", path }], link),
      ).toEqual([{ code: "missing_translation", entity: "quiz", field }]);
    });
  });

  describe("given problems of items of the survey's lists", () => {
    it.each([
      ["categories.api-c1.name.en", "category", "c1", "name"],
      [
        "orientations.api-o1.description.en",
        "orientation",
        "o1",
        "description",
      ],
      ["questions.api-q1.text.en", "question", "q1", "text"],
      [
        "questions.api-q1.possibleAnswers.api-a1.orientationIds",
        "question",
        "q1",
        "possibleAnswers",
      ],
      ["questions.api-q1.categoryId", "question", "q1", "categoryId"],
      [
        "resultSections.api-m1.copies.label.compare.en",
        "module",
        "m1",
        "copies",
      ],
    ])("names %s by the draft's id", (path, entity, entityId, field) => {
      expect(toDraftReviewProblems([{ code: "x", path }], link)).toEqual([
        { code: "x", entity, entityId, field },
      ]);
    });
  });

  describe("given an id the link does not know, or a whole list", () => {
    it("names the entity without an id", () => {
      expect(
        toDraftReviewProblems(
          [
            { code: "missing_translation", path: "questions.other.text.en" },
            { code: "one_category", path: "categories" },
          ],
          link,
        ),
      ).toEqual([
        { code: "missing_translation", entity: "question", field: "text" },
        { code: "one_category", entity: "category", field: "categories" },
      ]);
    });

    it("names every item without an id when there is no link", () => {
      expect(
        toDraftReviewProblems([
          { code: "x", path: "orientations.api-o1.generalName.pl" },
        ]),
      ).toEqual([{ code: "x", entity: "orientation", field: "generalName" }]);
    });
  });
});
