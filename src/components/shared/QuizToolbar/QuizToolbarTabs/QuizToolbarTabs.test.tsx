import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarTabs } from "./QuizToolbarTabs";

describe("<QuizToolbarTabs />", () => {
  describe("given a chosen category", () => {
    it("shows the three tabs with that one selected, each 40 px high", () => {
      renderWithI18n(<QuizToolbarTabs value="social" onChange={vi.fn()} />);

      const list = screen.getByRole("tablist", { name: "Rodzaje quizów" });

      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Wszystkie",
        "Wyborcze",
        "Społecznościowe",
      ]);
      expect(
        screen.getByRole("tab", { name: "Społecznościowe" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(list).toHaveClass(
        "[&>[role=tab]]:h-10",
        "overflow-x-auto",
        "-m-1",
      );
    });
  });

  describe("when another tab is chosen", () => {
    it("passes its category on", () => {
      const onChange = vi.fn();

      renderWithI18n(<QuizToolbarTabs value="all" onChange={onChange} />);
      fireEvent.click(screen.getByRole("tab", { name: "Wyborcze" }));

      expect(onChange).toHaveBeenCalledWith("electoral");
    });
  });
});
