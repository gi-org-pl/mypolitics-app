import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizListLoadError } from "./QuizListLoadError";

describe("<QuizListLoadError />", () => {
  describe("when the quizzes could not be read", () => {
    it("says so", () => {
      renderWithI18n(<QuizListLoadError onRetry={vi.fn()} />);

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać quizów",
      );
    });
  });

  describe("when the retry button is pressed", () => {
    it("asks for the quizzes again", () => {
      const onRetry = vi.fn();

      renderWithI18n(<QuizListLoadError onRetry={onRetry} />);
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
