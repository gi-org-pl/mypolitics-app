import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLandingBand } from "./QuizLandingBand";

// Numbers of its own: the ones of the old site are read again before the switch.
vi.mock("@/constants/legacy-quiz-takers", () => ({
  LEGACY_QUIZ_TAKERS: { "test-filozoficzny": 97_320 },
}));

describe("<QuizLandingBand />", () => {
  describe("given a quiz without a logo", () => {
    it("names the quiz and lists its facts over the generated background", () => {
      const { container } = renderWithI18n(
        <QuizLandingBand
          survey={createSurvey({
            name: "Quiz Tożsamościowy",
            averageFinishTime: 15,
            totalSolvedSurveys: 397_728,
          })}
          slug="mypolitics"
        />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toHaveLength(3);
      expect(container.querySelector("svg")).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given where the quiz starts", () => {
    it("puts the start under the facts, on the band", () => {
      renderWithI18n(
        <MemoryRouter>
          <QuizLandingBand
            survey={createSurvey({ name: "Quiz Tożsamościowy" })}
            slug="mypolitics"
            start={{ slug: "mypolitics" }}
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", "/surveys/mypolitics");
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo with the quiz's name as the heading's name", () => {
      renderWithI18n(
        <QuizLandingBand
          survey={createSurvey({ name: "Wyborczy 2023" })}
          slug="wyborczy-2023"
        />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Wyborczy 2023" }),
      ).toContainElement(screen.getByRole("img", { name: "Wyborczy 2023" }));
    });
  });

  describe("given a project without a count of takers", () => {
    it("shows no takers chip", () => {
      renderWithI18n(
        <QuizLandingBand
          survey={createSurvey({ averageFinishTime: 10 })}
          slug="qt-2025"
        />,
      );

      expect(screen.queryByText(/rozwiązań/)).not.toBeInTheDocument();
    });
  });

  describe("given a quiz solved on the old site", () => {
    it("counts those takers", () => {
      renderWithI18n(
        <QuizLandingBand survey={createSurvey()} slug="test-filozoficzny" />,
      );

      expect(screen.getByText(/97.000\+ rozwiązań/)).toBeInTheDocument();
    });
  });

  describe("given a quiz with orientations that have pictures", () => {
    it("shows them in a row along the bottom edge, as decoration", () => {
      renderWithI18n(
        <QuizLandingBand
          survey={createSurvey({
            orientations: ["a", "b", "c"].map((id) =>
              createOrientation(id, undefined, { imageUrl: "/icon.svg" }),
            ),
          })}
          slug="mypolitics"
        />,
      );

      expect(screen.getByTestId("quiz-orientation-row")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
