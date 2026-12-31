import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { getStudyQuizEntry } from "@/utils/vitest/getStudyQuizEntry.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyParticipation } from "./EduSurveyParticipation";
import type { EduSurveyParticipationProps } from "./EduSurveyParticipation.types";

const HEADING = "Weź udział";
const QUIZ_NAME = "Moje poglądy obywatelskie";

const renderSection = (props: Partial<EduSurveyParticipationProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <EduSurveyParticipation
        quiz={getStudyQuizEntry()}
        status="ready"
        onRetry={() => undefined}
        {...props}
      />
    </MemoryRouter>,
  );

describe("<EduSurveyParticipation />", () => {
  describe("given the survey's quiz", () => {
    it("is a section named by its heading with the card that opens the quiz", () => {
      renderSection();

      const section = screen.getByRole("region", { name: HEADING });

      expect(
        within(section).getByRole("link", { name: QUIZ_NAME }),
      ).toHaveAttribute("href", "/quizzes/moje-poglady-obywatelskie");
      expect(
        within(section).getByRole("heading", { level: 3, name: QUIZ_NAME }),
      ).toBeInTheDocument();
    });

    it("shows on the card only the first paragraph of the quiz's description", () => {
      renderSection();

      expect(
        screen.getByText(/zobaczysz wynik na sześciu osiach/),
      ).toBeInTheDocument();
      expect(
        screen.queryByText(/To pełna wersja badania/),
      ).not.toBeInTheDocument();
    });

    it("says what is not asked and that a shorter version follows other quizzes", () => {
      renderSection();

      expect(
        screen.getByText(/Nie pytamy o sympatie partyjne/),
      ).toBeInTheDocument();
      expect(screen.getByText(/Krótszą wersję badania/)).toBeInTheDocument();
    });
  });

  describe("while the quiz is read", () => {
    it("keeps the text beside the place of the card", () => {
      renderSection({ quiz: undefined, status: "loading" });

      expect(screen.getByRole("region", { name: HEADING })).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.getByTestId("quiz-card-skeleton")).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a list that could not be read", () => {
    it("says so in the place of the card and reads it again when asked", async () => {
      const onRetry = vi.fn();
      renderSection({ quiz: undefined, status: "failed", onRetry });

      expect(screen.getByRole("alert")).toBeInTheDocument();

      await userEvent.click(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      );

      expect(onRetry).toHaveBeenCalledOnce();
    });
  });

  describe("given lists without the quiz", () => {
    it("renders nothing", () => {
      renderSection({ quiz: undefined });

      expect(screen.queryByRole("region")).not.toBeInTheDocument();
      expect(screen.queryByText(HEADING)).not.toBeInTheDocument();
    });
  });
});
