import { setupI18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { messages as enMessages } from "@/locales/en/messages";
import { messages as plMessages } from "@/locales/pl/messages";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useQuizFacts } from "./useQuizFacts";

// Numbers of its own: the ones of the old site are read again before the switch.
vi.mock("@/constants/legacy-quiz-takers", () => ({
  LEGACY_QUIZ_TAKERS: { "eurowyborczy-2024": 132_998 },
}));

const i18n = setupI18n({
  locale: "pl",
  messages: { en: enMessages, pl: plMessages },
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const getLabels = (
  survey: Parameters<typeof useQuizFacts>[0],
  slug = "qt-2025",
) =>
  renderHook(() => useQuizFacts(survey, slug), { wrapper }).result.current.map(
    ({ label }) => label.replaceAll("\u00a0", " "),
  );

const withQuestions = (count: number) => {
  const survey = createSurvey();
  const [question] = survey.questions;

  return Array.from({ length: count }, (_, index) => ({
    ...question,
    id: `q${index}`,
  }));
};

describe("useQuizFacts()", () => {
  afterEach(() => {
    act(() => i18n.activate("pl"));
  });

  describe("given the identity quiz", () => {
    it("returns the questions, the time and the rounded takers, in that order", () => {
      expect(
        getLabels(
          createSurvey({
            questions: withQuestions(102),
            averageFinishTime: 15,
            totalSolvedSurveys: 397_728,
          }),
        ),
      ).toEqual(["102 pytania", "ok. 15 min", "397 000+ rozwiązań"]);
    });
  });

  describe("given counts of questions", () => {
    it.each([
      [1, "1 pytanie"],
      [2, "2 pytania"],
      [5, "5 pytań"],
      [12, "12 pytań"],
      [22, "22 pytania"],
      [25, "25 pytań"],
    ])("names %i questions with their Polish plural form", (count, label) => {
      expect(
        getLabels(createSurvey({ questions: withQuestions(count) }))[0],
      ).toBe(label);
    });
  });

  describe("given a quiz the API gives no time and no takers for", () => {
    it("leaves both out", () => {
      expect(getLabels(createSurvey({ questions: withQuestions(5) }))).toEqual([
        "5 pytań",
      ]);
    });
  });

  describe("given fewer than a thousand takers", () => {
    it("leaves the takers out", () => {
      expect(
        getLabels(
          createSurvey({
            questions: withQuestions(5),
            averageFinishTime: 6,
            totalSolvedSurveys: 999,
          }),
        ),
      ).toEqual(["5 pytań", "ok. 6 min"]);
    });
  });

  describe("given a quiz solved on the old site", () => {
    it("counts those takers, as its card does", () => {
      expect(
        getLabels(
          createSurvey({
            questions: withQuestions(5),
            totalSolvedSurveys: 3,
          }),
          "eurowyborczy-2024",
        ),
      ).toEqual(["5 pytań", "133 000+ rozwiązań"]);
    });
  });

  describe("given a quiz with no questions", () => {
    it("leaves the questions out", () => {
      expect(
        getLabels(createSurvey({ questions: [], averageFinishTime: 6 })),
      ).toEqual(["ok. 6 min"]);
    });
  });

  describe("in English", () => {
    it("writes the facts in English with English numbers", () => {
      act(() => i18n.activate("en"));

      expect(
        getLabels(
          createSurvey({
            questions: withQuestions(1),
            averageFinishTime: 15,
            totalSolvedSurveys: 397_728,
          }),
        ),
      ).toEqual(["1 question", "about 15 min", "397,000+ completions"]);
    });
  });
});
