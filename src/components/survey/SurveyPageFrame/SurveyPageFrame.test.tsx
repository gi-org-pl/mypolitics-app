import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyPageFrame } from "./SurveyPageFrame";

describe("<SurveyPageFrame />", () => {
  describe("given funding tags", () => {
    it("shows the marking after the column, which keeps its place", () => {
      const { container } = renderWithI18n(
        <SurveyPageFrame columnClassName="column" fundingTags={["funding-fm"]}>
          <p>Questionnaire</p>
        </SurveyPageFrame>,
      );

      expect(screen.getByText("Questionnaire").parentElement).toHaveClass(
        "column",
      );
      expect(container.lastElementChild).toHaveTextContent(/^Sfinansowano/);
    });
  });

  describe("given no funding tag", () => {
    it("draws the column alone", () => {
      const { container } = renderWithI18n(
        <SurveyPageFrame columnClassName="column" fundingTags={["world"]}>
          <p>Questionnaire</p>
        </SurveyPageFrame>,
      );

      expect(container.children).toHaveLength(1);
    });
  });
});
