import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { MyQuiz, MyQuizPreview } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useMyQuizFacts } from "./useMyQuizFacts";

const NOW = new Date("2026-12-06T12:00:00.000Z");
const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);
const facts = (quiz: MyQuiz, preview?: MyQuizPreview) =>
  renderHook(() => useMyQuizFacts(quiz, preview, NOW), { wrapper }).result
    .current;

describe("useMyQuizFacts()", () => {
  describe("given a draft changed two hours ago with 12 questions", () => {
    it("gives the questions and the last change", () => {
      expect(
        facts(
          createMyQuiz({
            questionCount: 12,
            changedAt: "2026-12-06T09:30:00.000Z",
          }),
        ),
      ).toEqual([
        expect.objectContaining({
          key: "questions",
          label: "12",
          accessibleLabel: "12 pytań",
        }),
        expect.objectContaining({
          key: "changed",
          label: "2 godz. temu",
          accessibleLabel: "Zmieniony 2 godz. temu",
        }),
      ]);
    });
  });

  describe("given a quiz whose preview knows the questions", () => {
    it("takes the preview's count", () => {
      const [questions] = facts(createMyQuiz({ source: "account" }), {
        colors: [],
        orientations: [],
        questionCount: 2,
      });

      expect(questions).toMatchObject({
        label: "2",
        accessibleLabel: "2 pytania",
      });
    });
  });

  describe("given a quiz with no known count of questions", () => {
    it("gives the last change only", () => {
      expect(
        facts(createMyQuiz({ source: "account" })).map((f) => f.key),
      ).toEqual(["changed"]);
    });
  });

  describe("given an approved quiz with its result count", () => {
    it("gives the results in short instead of the last change", () => {
      const [, results] = facts(
        createMyQuiz({ source: "account", status: "published" }),
        { colors: [], orientations: [], questionCount: 30, resultCount: 1240 },
      );

      expect(results).toMatchObject({
        key: "results",
        label: "1,2 tys.", // with a non-breaking space
        accessibleLabel: "1240 wyników",
      });
    });
  });

  describe("given an approved quiz whose result count is not known", () => {
    it("falls back to the last change", () => {
      const keys = facts(
        createMyQuiz({ source: "account", status: "unlisted" }),
        { colors: [], orientations: [], questionCount: 1 },
      ).map((f) => f.key);

      expect(keys).toEqual(["questions", "changed"]);
    });
  });

  describe("given a last change that cannot be read", () => {
    it("leaves the change out", () => {
      expect(
        facts(createMyQuiz({ questionCount: 3, changedAt: "?" })).map(
          (f) => f.key,
        ),
      ).toEqual(["questions"]);
    });
  });
});
