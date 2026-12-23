import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { AdminQuizOutline } from "./AdminQuizOutline";

describe("<AdminQuizOutline />", () => {
  describe("given a description, questions and axes", () => {
    it("shows the description, every question and every axis under their counts", () => {
      const survey = createSurvey({
        orientations: [createOrientation("a", "Lewica")],
        axes: [createSurveyAxis("x", ["a"], [])],
      });

      renderWithI18n(
        <AdminQuizOutline survey={survey} description="Pięć pytań o wodę." />,
      );

      expect(screen.getByText("Pięć pytań o wodę.")).toBeTruthy();
      expect(
        screen.getByRole("heading", {
          name: `Pytania (${survey.questions.length})`,
        }),
      ).toBeTruthy();
      expect(screen.getByRole("heading", { name: "Osie (1)" })).toBeTruthy();
      expect(screen.getByText("Oś x")).toBeTruthy();
    });
  });

  describe("given a description with Markdown", () => {
    it("shows its paragraphs as plain text, as the page of the quiz does", () => {
      renderWithI18n(
        <AdminQuizOutline
          survey={createSurvey()}
          description={"**Zasady** Q&amp;A\n\n- 2 \\* 3"}
        />,
      );

      expect(screen.getByText(/Zasady/).textContent).toBe(
        "Zasady Q&A\n\n2 * 3",
      );
    });
  });

  describe("given no description and no axes", () => {
    it("shows the questions only", () => {
      renderWithI18n(<AdminQuizOutline survey={createSurvey()} />);

      expect(screen.queryByRole("heading", { name: /Osie/ })).toBeNull();
      expect(screen.getAllByRole("heading")).toHaveLength(1);
    });
  });
});
