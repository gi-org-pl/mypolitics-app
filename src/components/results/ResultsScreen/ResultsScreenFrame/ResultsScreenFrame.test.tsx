import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Survey } from "@/types/survey";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { ResultsScreenFrame } from "./ResultsScreenFrame";

// A quiz of myPolitics with a logo is known by its slug only in a build with
// the quiz mocks, so the address of the quiz below stands for one.
const LOGO_SURVEY_ID = "survey-with-a-logo";

vi.mock("@/utils/quiz-slugs/getQuizAddress", async (importActual) => {
  const actual =
    await importActual<typeof import("@/utils/quiz-slugs/getQuizAddress")>();

  return {
    getQuizAddress: (survey: Survey) =>
      survey.id === LOGO_SURVEY_ID
        ? "wyborczy-2023"
        : actual.getQuizAddress(survey),
  };
});

const MYPOLITICS_PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";

const renderFrame = (survey?: Survey) =>
  renderWithI18n(
    <MemoryRouter>
      <ResultsScreenFrame survey={survey}>
        <p>The sheet of the result</p>
      </ResultsScreenFrame>
    </MemoryRouter>,
  );

const getStart = () => screen.getByRole("link", { name: "Rozpocznij" });

// The part of the page the sheet stands on.
const getSection = () =>
  screen.getByText("The sheet of the result").parentElement?.parentElement;

describe("<ResultsScreenFrame />", () => {
  describe("given a quiz of myPolitics", () => {
    it("shows its band and takes it again from its slug", () => {
      renderFrame(
        createSurvey({
          name: "Quiz testowy",
          projectId: MYPOLITICS_PROJECT_ID,
        }),
      );

      expect(screen.getByTestId("results-quiz-band")).toHaveTextContent(
        "Quiz testowy",
      );
      expect(getStart()).toHaveAttribute("href", "/surveys/qt-2025");
    });

    it("stands the result on the light background of the quiz", () => {
      renderFrame(createSurvey({ projectId: MYPOLITICS_PROJECT_ID }));

      const sheet = screen.getByText("The sheet of the result");
      const section = sheet.parentElement?.parentElement;

      expect(section?.querySelector(":scope > [data-style]")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(sheet.parentElement).toHaveClass("relative", "max-w-178");
    });

    it("takes the height a short result leaves over", () => {
      renderFrame(createSurvey({ projectId: MYPOLITICS_PROJECT_ID }));

      expect(getSection()).toHaveAttribute("data-fills-main");
      expect(getSection()).toHaveClass("grow", "shrink-0");
    });
  });

  describe("given a quiz of myPolitics with a logo", () => {
    it("shows the logo in place of the name", () => {
      renderFrame(
        createSurvey({ id: LOGO_SURVEY_ID, name: "Test Wyborczy 2023" }),
      );

      expect(
        screen.getByRole("img", { name: "Test Wyborczy 2023" }),
      ).toBeInTheDocument();
      expect(getStart()).toHaveAttribute("href", "/surveys/wyborczy-2023");
    });
  });

  describe("given a quiz of the community", () => {
    afterEach(() => localStorage.clear());

    it("says to continue it when the taker has begun it again", () => {
      storeSurveyRecord("project-of-the-api", { answers: 2 });
      renderFrame(
        createSurvey({
          projectId: "project-of-the-api",
          isOfficial: false,
          slugs: ["moj-quiz"],
        }),
      );

      expect(screen.getByRole("link", { name: "Kontynuuj" })).toHaveAttribute(
        "href",
        "/surveys/moj-quiz",
      );
    });

    it("takes it again at its main slug", () => {
      renderFrame(
        createSurvey({
          isOfficial: false,
          slugs: ["moj-quiz", "stary-adres"],
        }),
      );

      expect(getStart()).toHaveAttribute("href", "/surveys/moj-quiz");
    });

    it("takes it again at its identifier while it has no slug", () => {
      renderFrame(createSurvey({ id: "quiz-id", isOfficial: false }));

      expect(getStart()).toHaveAttribute("href", "/surveys/quiz-id");
    });

    it("never shows the logo of a quiz of myPolitics its slug may match", () => {
      renderFrame(
        createSurvey({
          isOfficial: false,
          name: "Wyborczy",
          slugs: ["wyborczy-2023"],
        }),
      );

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByText("Wyborczy")).toBeInTheDocument();
    });
  });

  describe("given a quiz of myPolitics the app keeps no slug for", () => {
    it("shows its band with no action", () => {
      renderFrame(createSurvey({ name: "Quiz bez adresu" }));

      expect(screen.getByText("Quiz bez adresu")).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a result on its way", () => {
    it("holds the place of the band, empty, over the sheet's place", () => {
      renderFrame();

      expect(
        screen.getByTestId("results-quiz-band-placeholder"),
      ).toHaveAttribute("aria-hidden", "true");
      expect(screen.queryByTestId("results-quiz-band")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(screen.getByText("The sheet of the result")).toBeInTheDocument();
    });

    it("takes the height the page leaves over, as the result will", () => {
      renderFrame();

      expect(getSection()).toHaveAttribute("data-fills-main");
      expect(getSection()).toHaveClass("grow", "shrink-0");
    });
  });
});
