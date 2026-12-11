import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyParticipation } from "./EduSurveyParticipation";

describe("<EduSurveyParticipation />", () => {
  describe("when rendered", () => {
    it("is a section named by its heading, with the two ways", () => {
      renderWithI18n(<EduSurveyParticipation />);

      const section = screen.getByRole("region", { name: "Jak wziąć udział" });

      expect(
        within(section).getByText("Pełny quiz o demokracji"),
      ).toBeInTheDocument();
      expect(
        within(section).getByText("Krótki dodatek po innym quizie"),
      ).toBeInTheDocument();
    });

    it("says the answers are anonymous", () => {
      renderWithI18n(<EduSurveyParticipation />);

      expect(screen.getByText(/Odpowiedzi są anonimowe/)).toBeInTheDocument();
    });

    it("shows a working question of the questionnaire on a phone", () => {
      renderWithI18n(<EduSurveyParticipation />);

      expect(
        screen.getByRole("figure", {
          name: "Robocze pytanie z projektu badania",
        }),
      ).toBeInTheDocument();
    });
  });
});
