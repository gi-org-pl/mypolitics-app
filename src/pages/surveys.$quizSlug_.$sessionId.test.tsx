import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import LegacySurveyPage from "./surveys.$quizSlug_.$sessionId";

const NOT_FOUND_HEADING = /to jest błąd 404/i;
const QUESTIONNAIRE = "Kwestionariusz";

const renderPage = (address: string) => {
  const router = createMemoryRouter(
    [
      { path: "/", element: <p>Start</p> },
      { path: "/surveys/:quizSlug", element: <p>{QUESTIONNAIRE}</p> },
      {
        path: "/surveys/:quizSlug/:sessionId",
        element: <LegacySurveyPage />,
      },
    ],
    { initialEntries: ["/", address], initialIndex: 1 },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("<LegacySurveyPage />", () => {
  describe("given the legacy address of a session of a known quiz", () => {
    it("replaces the address with the questionnaire of the quiz, dropping the identifier", () => {
      const router = renderPage("/surveys/qt-2025/abc");

      expect(router.state.location.pathname).toBe("/surveys/qt-2025");
      expect(router.state.historyAction).toBe("REPLACE");
      expect(screen.getByText(QUESTIONNAIRE)).toBeInTheDocument();
    });

    it("keeps the slug as it was typed", () => {
      const router = renderPage("/surveys/Prezydencki2025/abc");

      expect(router.state.location.pathname).toBe("/surveys/Prezydencki2025");
    });
  });

  describe("given a session at the standing address of the quiz in the hero", () => {
    it.each(["mypolitics", "MyPolitics"])(
      "leads /surveys/%s/abc to the quiz that had the address before",
      (slug) => {
        const router = renderPage(`/surveys/${slug}/abc`);

        expect(router.state.location.pathname).toBe("/surveys/qt-2025");
        expect(router.state.historyAction).toBe("REPLACE");
      },
    );
  });

  describe("given a slug the app does not know", () => {
    it("shows the not-found page and stays at the address", () => {
      const router = renderPage("/surveys/nie-ma-takiego-quizu/abc");

      expect(
        screen.getByRole("heading", { level: 1, name: NOT_FOUND_HEADING }),
      ).toBeInTheDocument();
      expect(router.state.location.pathname).toBe(
        "/surveys/nie-ma-takiego-quizu/abc",
      );
    });
  });
});
