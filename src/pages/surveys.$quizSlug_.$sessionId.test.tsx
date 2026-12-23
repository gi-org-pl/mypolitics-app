import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";

import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import LegacySurveyPage, { meta } from "./surveys.$quizSlug_.$sessionId";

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
    it("leads to the questionnaire, which reads the quiz from the API", () => {
      const router = renderPage("/surveys/quiz-z-api/abc");

      expect(router.state.location.pathname).toBe("/surveys/quiz-z-api");
      expect(router.state.historyAction).toBe("REPLACE");
      expect(screen.getByText(QUESTIONNAIRE)).toBeInTheDocument();
    });
  });

  describe("given any of these addresses", () => {
    it("is not indexed", () => {
      const tags = meta({
        params: { quizSlug: "quiz-z-api", sessionId: "abc" },
        matches: [{ meta: getSiteMeta() }, { meta: [] }],
      } as unknown as Parameters<typeof meta>[0]);

      expect(tags).toContainEqual({
        name: "robots",
        content: "noindex, follow",
      });
    });
  });
});
