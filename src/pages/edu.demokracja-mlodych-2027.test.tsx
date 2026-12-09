import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduSurveyPage from "./edu.demokracja-mlodych-2027";

describe("<EduSurveyPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(<EduSurveyPage />);

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Demokracja Młodych 2027",
        }),
      ).toBeInTheDocument();
    });
  });
});
