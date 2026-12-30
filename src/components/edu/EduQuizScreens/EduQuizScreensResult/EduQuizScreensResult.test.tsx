import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduQuizScreensResult } from "./EduQuizScreensResult";

describe("<EduQuizScreensResult />", () => {
  describe("when rendered", () => {
    it("labels both ends of each of the four axes", () => {
      renderWithI18n(<EduQuizScreensResult />);

      for (const name of ["Ugoda", "Walka", "Interesy", "Idee"]) {
        expect(screen.getAllByText(name).length).toBeGreaterThan(0);
      }
    });

    it("says the result is an example", () => {
      renderWithI18n(<EduQuizScreensResult />);

      expect(screen.getByText(/Przykładowy wynik/)).toBeInTheDocument();
    });
  });
});
