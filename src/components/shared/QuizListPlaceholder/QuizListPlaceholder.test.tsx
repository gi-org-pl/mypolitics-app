import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizListPlaceholder } from "./QuizListPlaceholder";

describe("<QuizListPlaceholder />", () => {
  describe("while the quizzes are read", () => {
    it("is busy, with the shapes of the cards and nothing to press", () => {
      const { container } = renderWithI18n(
        <QuizListPlaceholder status="loading" count={5} onRetry={vi.fn()} />,
      );

      expect(container.querySelector("[aria-busy='true']")).not.toBeNull();
      expect(container.querySelectorAll("span")).toHaveLength(5);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given the quizzes could not be read", () => {
    it("says so and reads them again when asked", () => {
      const onRetry = vi.fn();

      renderWithI18n(
        <QuizListPlaceholder status="failed" count={5} onRetry={onRetry} />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać quizów",
      );

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
