import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyParticipationPhone } from "./EduSurveyParticipationPhone";

describe("<EduSurveyParticipationPhone />", () => {
  describe("when rendered", () => {
    it("shows the working question and its four answers", () => {
      renderWithI18n(<EduSurveyParticipationPhone />);

      expect(
        screen.getByText(/Gdy Twoja gmina planuje zmianę rozkładu autobusów/),
      ).toBeInTheDocument();
      expect(screen.getByText("Bardzo prawdopodobne")).toBeInTheDocument();
      expect(screen.getByText("Bardzo mało prawdopodobne")).toBeInTheDocument();
    });
  });
});
