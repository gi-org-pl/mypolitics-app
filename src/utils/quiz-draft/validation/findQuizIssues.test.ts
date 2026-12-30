import { describe, expect, it } from "vitest";

import {
  createReadyDraft,
  createTestDraft,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { findQuizIssues } from "./findQuizIssues";

const codes = (draft: ReturnType<typeof createTestDraft>) =>
  findQuizIssues(draft).map(({ code }) => code);

describe("findQuizIssues()", () => {
  describe("given a complete quiz", () => {
    it("finds nothing", () => {
      expect(findQuizIssues(createReadyDraft())).toEqual([]);
    });
  });

  describe("given a quiz with fewer than three questions", () => {
    it("lists questions.few on the questions tab, until there are three", () => {
      expect(findQuizIssues(createTestDraft())).toEqual([
        { code: "questions.few", tab: "questions", blocking: true },
      ]);
    });
  });

  describe("given a blank title in the default language", () => {
    it("lists quiz.title", () => {
      const draft = createReadyDraft();

      draft.copies = [{ key: "title", lang: "pl", value: "  " }];

      expect(codes(draft)).toEqual(["quiz.title"]);
    });
  });

  describe("given no orientations and no result modules", () => {
    it("lists both", () => {
      const draft = createReadyDraft();

      draft.orientations = [];
      draft.resultModules = [];

      expect(codes(draft)).toEqual(["orientations.none", "modules.none"]);
    });
  });

  describe("given lists over their limits", () => {
    it("warns, and blocks only for the result modules", () => {
      const draft = createReadyDraft();
      const many = <Item>(item: Item, count: number): Item[] =>
        Array.from({ length: count }, () => item);

      draft.orientations = many(draft.orientations[0], 101);
      draft.axes = many(draft.axes[0], 21);
      draft.questions = many(draft.questions[0], 501);
      draft.categories = many(draft.categories[0], 31);
      draft.resultModules = many(draft.resultModules[0], 51);

      expect(findQuizIssues(draft)).toEqual([
        { code: "limit.orientations", tab: "basics", blocking: false },
        { code: "limit.axes", tab: "basics", blocking: false },
        { code: "limit.questions", tab: "questions", blocking: false },
        { code: "limit.categories", tab: "questions", blocking: false },
        { code: "limit.modules", tab: "results", blocking: true },
      ]);
    });
  });
});
