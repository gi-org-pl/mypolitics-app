import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduLessonSteps } from "./EduLessonSteps";

describe("<EduLessonSteps />", () => {
  describe("when rendered", () => {
    it("is a section named by its heading, with the four steps in order", () => {
      renderWithI18n(<EduLessonSteps />);

      const section = screen.getByRole("region", {
        name: "Lekcja z quizem krok po kroku",
      });
      const [steps] = within(section).getAllByRole("list");

      expect(within(steps).getAllByRole("listitem")).toHaveLength(4);
      expect(within(steps).getAllByRole("listitem")[0]).toHaveTextContent(
        "Przygotowanie",
      );
    });

    it("shows the students' screens beside the steps", () => {
      renderWithI18n(<EduLessonSteps />);

      expect(screen.getAllByRole("figure")).toHaveLength(2);
    });
  });
});
