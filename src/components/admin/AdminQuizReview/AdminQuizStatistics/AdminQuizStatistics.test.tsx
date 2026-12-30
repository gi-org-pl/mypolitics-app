import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ProjectStatisticsState } from "@/types/admin-statistics";
import { createProjectStatistics } from "@/utils/admin/statistics/statistics.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizStatistics } from "./AdminQuizStatistics";

const setup = (state: ProjectStatisticsState) => {
  const onRetry = vi.fn();
  const { container } = renderWithI18n(
    <AdminQuizStatistics state={state} onRetry={onRetry} />,
  );

  return { onRetry, container };
};

const withoutRecentSolves = (total?: number): ProjectStatisticsState => ({
  kind: "ready",
  statistics: {
    counts: { total, month: 0, week: 0, day: 0 },
    daily: { to: "2026-12-30T10:00:00.000Z", counts: [0, 0] },
  },
});

describe("<AdminQuizStatistics />", () => {
  describe("while they are read", () => {
    it("shows grey blocks that say so", () => {
      setup({ kind: "loading" });

      expect(
        screen.getByRole("status", { name: "Wczytujemy statystyki" }),
      ).toBeInTheDocument();
    });
  });

  describe("when they could not be read", () => {
    it("offers to try again", () => {
      const { onRetry } = setup({ kind: "failed" });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledOnce();
    });
  });

  describe("given a quiz that is solved", () => {
    it("shows the count of all time beside the days", () => {
      const { container } = setup({
        kind: "ready",
        statistics: createProjectStatistics(1240),
      });

      expect(container).toHaveTextContent(/1\s?240/);
      expect(screen.queryByText("Brak rozwiązań")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz nobody solved", () => {
    it("says only that", () => {
      const { container } = setup(withoutRecentSolves(0));

      expect(container).toHaveTextContent(/^Brak rozwiązań$/);
    });
  });

  describe("given no solves lately", () => {
    it.each([
      ["solved before", 12],
      ["not known to be solved ever", undefined],
    ])("shows the days of a quiz %s", (_, total) => {
      setup(withoutRecentSolves(total));

      expect(screen.queryByText("Brak rozwiązań")).not.toBeInTheDocument();
    });
  });
});
