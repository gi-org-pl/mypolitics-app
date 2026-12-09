import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import type { AdminQuizFilter, AdminSurveysOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizListBody } from "./AdminQuizListBody";

const LISTED: AdminSurveysOutcome = {
  kind: "listed",
  surveys: [
    { id: "a", title: "Quiz o klimacie", status: "READY_FOR_REVIEW" },
    { id: "b", title: "Quiz o podatkach", status: "PUBLISHED" },
  ],
};

const renderBody = (
  outcome: AdminSurveysOutcome | undefined,
  filter: AdminQuizFilter = "in-review",
  search = "",
  onRetry = vi.fn(),
) =>
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizListBody
        outcome={outcome}
        filter={filter}
        search={search}
        onRetry={onRetry}
      />
    </MemoryRouter>,
  );

describe("<AdminQuizListBody />", () => {
  describe("while the list is read", () => {
    it("shows busy grey rows", () => {
      renderBody(undefined);

      expect(
        screen.getByRole("list", { name: "Wczytujemy quizy" }),
      ).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("given the list and a filter", () => {
    it("shows the quizzes of the filter", () => {
      renderBody(LISTED);

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link")).toHaveTextContent("Quiz o klimacie");
    });
  });

  describe("given nothing in review", () => {
    it("says nothing waits", () => {
      renderBody({ kind: "listed", surveys: [] });

      expect(
        screen.getByText("Nic nie czeka na sprawdzenie"),
      ).toBeInTheDocument();
    });
  });

  describe("given an empty filter other than the review", () => {
    it("says there are no quizzes", () => {
      renderBody(LISTED, "draft");

      expect(screen.getByText("Brak quizów")).toBeInTheDocument();
    });
  });

  describe("given a search nothing matches", () => {
    it("says so", () => {
      renderBody(LISTED, "all", "wybory");

      expect(
        screen.getByText("Nic nie pasuje do wyszukiwania"),
      ).toBeInTheDocument();
    });
  });

  describe("given a list that could not be read", () => {
    it("offers a retry", () => {
      const onRetry = vi.fn();
      renderBody({ kind: "failed" }, "in-review", "", onRetry);

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
