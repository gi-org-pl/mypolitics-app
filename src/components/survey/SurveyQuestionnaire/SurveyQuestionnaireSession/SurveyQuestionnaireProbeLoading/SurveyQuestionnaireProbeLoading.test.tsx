import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyQuestionnaireProbeLoading } from "./SurveyQuestionnaireProbeLoading";

describe("<SurveyQuestionnaireProbeLoading />", () => {
  describe("when it renders", () => {
    it("tells a screen reader what is being read", () => {
      renderWithI18n(<SurveyQuestionnaireProbeLoading />);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie badania",
      );
    });
  });
});
