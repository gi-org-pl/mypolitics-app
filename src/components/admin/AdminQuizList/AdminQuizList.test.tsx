import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import type { AdminSurveysOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizList } from "./AdminQuizList";

const LISTED: AdminSurveysOutcome = {
  kind: "listed",
  surveys: [
    { id: "a", title: "Quiz o klimacie", status: "READY_FOR_REVIEW" },
    { id: "b", title: "Quiz o podatkach", status: "PUBLISHED" },
  ],
};

const renderList = (
  props: Partial<Parameters<typeof AdminQuizList>[0]> = {},
) => {
  const handlers = {
    onFilterChange: vi.fn(),
    onSearchChange: vi.fn(),
    onRetry: vi.fn(),
  };
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizList
        outcome={LISTED}
        filter="in-review"
        search=""
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminQuizList />", () => {
  describe("given the list", () => {
    it("shows the filters with the count of what waits, and its quizzes", () => {
      renderList();

      expect(
        screen.getByRole("tab", { name: "Do sprawdzenia (1)" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Quiz o klimacie");
    });
  });

  describe("when another filter is chosen", () => {
    it("asks for it", () => {
      const { onFilterChange } = renderList();

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Opublikowane" }));
      fireEvent.click(screen.getByRole("tab", { name: "Opublikowane" }));

      expect(onFilterChange).toHaveBeenCalledWith("approved");
    });
  });

  describe("when a search is typed", () => {
    it("passes it on", () => {
      const { onSearchChange } = renderList();

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
        {
          target: { value: "klimat" },
        },
      );

      expect(onSearchChange).toHaveBeenCalledWith("klimat");
    });
  });
});
