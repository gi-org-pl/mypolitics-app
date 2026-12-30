import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AdminStatisticsState } from "@/types/admin-statistics";
import { ADMIN_QUIZ_PROJECTS } from "@/utils/admin/quiz-list/adminQuizzes.fixtures";
import { createDailySolves } from "@/utils/admin/statistics/statistics.fixtures";
import { toAdminStatistics } from "@/utils/admin/statistics/toAdminStatistics";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminStatistics } from "./AdminStatistics";

const toReady = (hasCards: boolean): AdminStatisticsState => ({
  kind: "ready",
  statistics: toAdminStatistics(
    createDailySolves(ADMIN_QUIZ_PROJECTS),
    { projects: ADMIN_QUIZ_PROJECTS, hasCards },
    "all",
  ),
});

const renderStatistics = (state: AdminStatisticsState) => {
  const props = { onTypeChange: vi.fn(), onRetry: vi.fn() };
  renderWithI18n(
    <MemoryRouter>
      <AdminStatistics state={state} type="OFFICIAL" {...props} />
    </MemoryRouter>,
  );

  return props;
};

describe("<AdminStatistics />", () => {
  describe("given statistics", () => {
    it("shows the counts, the days and the ranking of the chosen type", () => {
      renderStatistics(toReady(true));

      expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
        "Oficjalne",
      );
      expect(screen.getByText("Rozwiązania")).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Dzień po dniu" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Najczęściej rozwiązywane" }),
      ).toBeInTheDocument();
    });
  });

  describe("given statistics without which quiz is which", () => {
    it("leaves out the total and the ranking", () => {
      renderStatistics(toReady(false));

      expect(screen.getByText("30 dni")).toBeInTheDocument();
      expect(screen.queryByText("Rozwiązania")).not.toBeInTheDocument();
      expect(
        screen.queryByText("Najczęściej rozwiązywane"),
      ).not.toBeInTheDocument();
    });
  });

  describe("when another type is chosen", () => {
    it("asks for it, while the statistics are read too", () => {
      const { onTypeChange } = renderStatistics({ kind: "loading" });

      expect(
        screen.getByRole("status", { name: "Wczytujemy statystyki" }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Społecznościowe" }));

      expect(onTypeChange).toHaveBeenCalledWith("COMMUNITY");
    });
  });

  describe("given statistics that could not be read", () => {
    it("offers to read them again", () => {
      const { onRetry } = renderStatistics({ kind: "failed" });

      fireEvent.click(screen.getByRole("button", { name: /ponownie/i }));

      expect(onRetry).toHaveBeenCalled();
    });
  });
});
