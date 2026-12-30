import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizNumbers } from "./AdminQuizNumbers";

describe("<AdminQuizNumbers />", () => {
  describe("given the questions and the solves", () => {
    it("shows both short and says them in words", () => {
      renderWithI18n(<AdminQuizNumbers questionCount={24} takers={2} />);

      expect(screen.getByText("24")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("24 pytania")).toHaveClass("sr-only");
      expect(screen.getByText("2 rozwiązania")).toHaveClass("sr-only");
    });
  });

  describe("given numbers that are not known", () => {
    it("shows none", () => {
      const { container } = renderWithI18n(<AdminQuizNumbers />);

      expect(container).toHaveTextContent(/^$/);
    });
  });
});
