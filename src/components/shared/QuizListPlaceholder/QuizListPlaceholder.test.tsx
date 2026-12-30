import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { QuizCatalogueStatus } from "@/types/quiz-catalogue";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizListPlaceholder } from "./QuizListPlaceholder";

const renderPlaceholder = (status: QuizCatalogueStatus, onRetry = vi.fn()) =>
  renderWithI18n(
    <QuizListPlaceholder
      status={status}
      skeleton={<span>shapes</span>}
      onRetry={onRetry}
    >
      <p>quizzes</p>
    </QuizListPlaceholder>,
  );

describe("<QuizListPlaceholder />", () => {
  describe("while the quizzes are read", () => {
    it("is busy, with the shapes of the list and nothing to press", () => {
      const { container } = renderPlaceholder("loading");

      expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
      expect(screen.getByText("shapes")).toBeInTheDocument();
      expect(screen.queryByText("quizzes")).not.toBeInTheDocument();
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("given the quizzes", () => {
    it("shows the list and is not busy", () => {
      const { container } = renderPlaceholder("ready");

      expect(container.firstElementChild).toHaveAttribute("aria-busy", "false");
      expect(screen.getByText("quizzes")).toBeInTheDocument();
      expect(screen.queryByText("shapes")).not.toBeInTheDocument();
    });
  });

  describe("given the quizzes could not be read", () => {
    it("says so in place of the list and reads them again when asked", () => {
      const onRetry = vi.fn();

      renderPlaceholder("failed", onRetry);

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się wczytać quizów",
      );
      expect(screen.queryByText("quizzes")).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
