import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduQuizScreens } from "./EduQuizScreens";

describe("<EduQuizScreens />", () => {
  describe("when rendered", () => {
    it("shows a question phone and a result phone, each named by its caption", () => {
      renderWithI18n(<EduQuizScreens />);

      expect(
        screen.getByRole("figure", { name: "Pytanie z wyjaśnieniem tematu" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("figure", { name: "Wynik na osiach quizu" }),
      ).toBeInTheDocument();
    });

    it("puts the question and its four answers on the first phone", () => {
      renderWithI18n(<EduQuizScreens />);

      expect(
        screen.getByText(/Wojna secesyjna wybuchła głównie ze sporu/),
      ).toBeInTheDocument();
      expect(screen.getByText("Zdecydowanie się zgadzam")).toBeInTheDocument();
      expect(
        screen.getByText("Zdecydowanie się nie zgadzam"),
      ).toBeInTheDocument();
    });
  });
});
