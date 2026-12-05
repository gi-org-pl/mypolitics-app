import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  ANSWER_CUSTOM,
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { getIssueTitle } from "./getIssueTitle";

const withModuleType = (draft: QuizDraft, type: string): QuizDraft => ({
  ...draft,
  resultModules: draft.resultModules.map((module) => ({ ...module, type })),
});

describe("getIssueTitle", () => {
  describe("given an issue of a question", () => {
    it("names the question by its number", () => {
      expect(
        getIssueTitle(
          {
            code: "question.text",
            tab: "questions",
            entityId: QUESTION_ID,
            blocking: true,
          },
          createTestDraft(),
          i18n,
        ),
      ).toBe("Pytanie 1");
    });
  });

  describe("given an issue of an answer", () => {
    it("names the question the answer belongs to", () => {
      expect(
        getIssueTitle(
          {
            code: "answer.text",
            tab: "questions",
            entityId: ANSWER_CUSTOM,
            blocking: true,
          },
          createTestDraft(),
          i18n,
        ),
      ).toBe("Pytanie 1");
    });
  });

  describe("given an issue of an axis", () => {
    const issue = {
      code: "axis.side",
      tab: "basics",
      entityId: AXIS_ID,
      blocking: true,
    } as const;

    it("names the axis by its name", () => {
      const draft = createTestDraft();
      const named: QuizDraft = {
        ...draft,
        axes: draft.axes.map((axis) => ({
          ...axis,
          copies: [{ key: "name", lang: "pl", value: "Miasto" }],
        })),
      };

      expect(getIssueTitle(issue, named, i18n)).toBe("Oś: Miasto");
    });

    it("names an axis without a name by its number", () => {
      const draft = createTestDraft();
      const unnamed: QuizDraft = {
        ...draft,
        axes: draft.axes.map((axis) => ({ ...axis, copies: [] })),
      };

      expect(getIssueTitle(issue, unnamed, i18n)).toBe("Oś 1");
    });
  });

  describe("given an issue of a module", () => {
    const issue = {
      code: "module.references",
      tab: "results",
      entityId: MODULE_ID,
      blocking: true,
    } as const;

    it("names the module by its type", () => {
      expect(
        getIssueTitle(
          issue,
          withModuleType(createTestDraft(), "horizontal_bar"),
          i18n,
        ),
      ).toBe("Wyniki: Ranking");
    });

    it("names a module of an unknown type as a module", () => {
      expect(
        getIssueTitle(issue, withModuleType(createTestDraft(), "future"), i18n),
      ).toBe("Wyniki: Moduł");
    });
  });

  describe("given an issue of the quiz as a whole", () => {
    it("names the tab", () => {
      expect(
        getIssueTitle(
          { code: "questions.few", tab: "questions", blocking: true },
          createTestDraft(),
          i18n,
        ),
      ).toBe("Pytania");
    });
  });
});
