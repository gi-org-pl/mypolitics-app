import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLanding } from "./QuizLanding";
import type { QuizLandingProps } from "./QuizLanding.types";

const renderLanding = (load: QuizLandingProps["load"]) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizLanding
        load={load}
        slug="mypolitics"
        start={{ type: "survey", slug: "mypolitics" }}
        onRetry={vi.fn()}
      />
    </MemoryRouter>,
  );

describe("<QuizLanding />", () => {
  describe("given a quiz that is loading", () => {
    it("shows the loading state only", () => {
      renderLanding({ status: SurveyLoadStatus.Loading });

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that could not be read", () => {
    it("shows the error with its retry only", () => {
      renderLanding({ status: SurveyLoadStatus.Failed });

      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that is ready", () => {
    it("shows the page of the quiz", () => {
      renderLanding({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ name: "Quiz Tożsamościowy" }),
      });

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      }
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });
});
