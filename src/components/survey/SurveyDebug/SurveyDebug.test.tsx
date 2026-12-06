import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

import { DEFAULT_LANGUAGE } from "@/constants/common";
import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { SurveyDebug } from "./SurveyDebug";

// The panel is a chunk of its own; its first load in a test takes a while.
const LAZY_LOAD_MS = 10_000;

const renderAt = (entry: string) => {
  getSurveySessionStore(debugSurvey).setState(
    createStartedSession(debugSurvey),
    true,
  );

  return render(
    <I18nProvider i18n={i18n}>
      <MemoryRouter initialEntries={[entry]}>
        <SurveyDebug survey={debugSurvey} />
      </MemoryRouter>
    </I18nProvider>,
  );
};

describe("<SurveyDebug />", () => {
  afterEach(() => sessionStorage.clear());

  describe("given the debug mode on", () => {
    it("shows the debug panel of the quiz", async () => {
      renderAt("/quizzes/mypolitics?debug");

      expect(
        await screen.findByRole(
          "complementary",
          { name: "Panel debugowania" },
          { timeout: LAZY_LOAD_MS },
        ),
      ).toBeInTheDocument();
    });

    it("loads the panel's texts with it, from the debug catalogue", async () => {
      i18n.activate("en");

      try {
        renderAt("/quizzes/mypolitics?debug");

        expect(
          await screen.findByRole(
            "complementary",
            { name: "Debug panel" },
            { timeout: LAZY_LOAD_MS },
          ),
        ).toBeInTheDocument();
      } finally {
        i18n.activate(DEFAULT_LANGUAGE);
      }
    });

    it("places it after the questionnaire, and beside the column, as tall as it, on a wide screen", async () => {
      renderAt("/quizzes/mypolitics?debug");

      const panel = await screen.findByRole(
        "complementary",
        { name: "Panel debugowania" },
        { timeout: LAZY_LOAD_MS },
      );

      expect(screen.getByTestId("debug-panel-place")).toHaveClass(
        "mt-4",
        "xl:absolute",
        "xl:inset-y-0",
        "xl:left-full",
      );
      expect(screen.getByTestId("debug-panel-place")).toContainElement(panel);
    });
  });

  describe("given the debug mode off", () => {
    it("renders nothing", () => {
      const { container } = renderAt("/quizzes/mypolitics");

      expect(container).toBeEmptyDOMElement();
    });
  });
});
