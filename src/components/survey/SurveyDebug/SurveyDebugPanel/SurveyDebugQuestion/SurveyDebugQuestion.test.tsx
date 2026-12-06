import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebugQuestion } from "./SurveyDebugQuestion";

describe("<SurveyDebugQuestion />", () => {
  describe("given an open question", () => {
    it("shows its number, its identifier, its category and its answers", () => {
      renderWithI18n(
        <SurveyDebugQuestion
          survey={debugSurvey}
          session={createStartedSession(debugSurvey, 2)}
        />,
      );

      const section = screen.getByRole("region", { name: "Bieżące pytanie" });

      expect(section).toHaveTextContent("Pytanie 3 z 3: q3");
      expect(section).toHaveTextContent("Kategoria: ecology");
      expect(
        screen.getByRole("list", { name: "Odpowiedzi i ich efekty" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a question with no category", () => {
    it("shows no category", () => {
      const survey = {
        ...debugSurvey,
        questions: debugSurvey.questions.map((question) => ({
          ...question,
          categoryId: undefined,
        })),
      };

      renderWithI18n(
        <SurveyDebugQuestion
          survey={survey}
          session={createStartedSession(survey)}
        />,
      );

      expect(screen.queryByText(/Kategoria/)).not.toBeInTheDocument();
    });
  });

  describe("given every question done", () => {
    it("says so", () => {
      renderWithI18n(
        <SurveyDebugQuestion
          survey={debugSurvey}
          session={createStartedSession(debugSurvey, 3)}
        />,
      );

      expect(
        screen.getByText("Wszystkie pytania są za Tobą."),
      ).toBeInTheDocument();
    });
  });
});
