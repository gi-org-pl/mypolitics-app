import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";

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
  });

  describe("given the debug mode off", () => {
    it("renders nothing", () => {
      const { container } = renderAt("/quizzes/mypolitics");

      expect(container).toBeEmptyDOMElement();
    });
  });
});
