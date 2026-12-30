import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { AdminQuizResults } from "./AdminQuizResults";

describe("<AdminQuizResults />", () => {
  describe("given a quiz with results", () => {
    it("shows the result a taker would see, without the tabs of a result", () => {
      renderWithI18n(<AdminQuizResults survey={identityResultQuiz} />);

      expect(
        screen.getAllByRole("heading", { level: 3 })[0],
      ).not.toBeEmptyDOMElement();
      expect(screen.getByText(/^\d+% pewności$/)).toBeInTheDocument();
      expect(screen.getByText("Ideologie")).toBeInTheDocument();
      expect(screen.getByText("Partie")).toBeInTheDocument();
      expect(screen.queryByRole("tab")).toBeNull();
    });

    it("draws other results", () => {
      const { container } = renderWithI18n(
        <AdminQuizResults survey={identityResultQuiz} />,
      );
      const seen = new Set([container.textContent]);

      for (let press = 0; press < 4; press += 1) {
        fireEvent.click(screen.getByRole("button", { name: "Losuj wynik" }));
        seen.add(container.textContent);
      }

      expect(seen.size).toBeGreaterThan(1);
    });
  });

  describe("given a quiz without results", () => {
    it("says so and offers nothing to draw", () => {
      renderWithI18n(
        <AdminQuizResults survey={createSurvey({ resultModules: [] })} />,
      );

      expect(
        screen.getByText("Wygląd wyników nie jest jeszcze ustawiony"),
      ).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Losuj wynik" })).toBeNull();
    });
  });
});
