import { screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { debugSurvey } from "@/utils/survey/debug/debugSurvey.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebug } from "./SurveyDebug";

// The chunk of the panel cannot be downloaded. A module of its own, as `lazy`
// keeps what it loaded.
vi.mock("./SurveyDebug.constants", async (importOriginal) => {
  const { lazy } = await import("react");

  return {
    ...(await importOriginal<object>()),
    LazySurveyDebugPanel: lazy(() =>
      Promise.reject(new TypeError("Failed to fetch")),
    ),
  };
});

describe("<SurveyDebug />", () => {
  afterEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  describe("given the panel cannot be downloaded", () => {
    it("leaves its place empty and keeps the quiz", async () => {
      const logError = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);

      renderWithI18n(
        <MemoryRouter initialEntries={["/quizzes/mypolitics?debug"]}>
          <p>Quiz</p>
          <SurveyDebug survey={debugSurvey} />
        </MemoryRouter>,
      );

      await waitFor(() =>
        expect(logError.mock.calls.flat()).toContainEqual(
          new TypeError("Failed to fetch"),
        ),
      );

      expect(screen.getByText("Quiz")).toBeInTheDocument();
      expect(screen.getByTestId("debug-panel-place")).toBeEmptyDOMElement();
    });
  });
});
