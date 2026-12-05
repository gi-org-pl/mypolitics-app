import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStartLink } from "./QuizStartLink";

describe("<QuizStartLink />", () => {
  describe("given a quiz", () => {
    it("is a link to the questionnaire of the quiz", () => {
      renderWithI18n(
        <MemoryRouter>
          <QuizStartLink slug="mypolitics" />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", "/surveys/mypolitics");
    });
  });
});
