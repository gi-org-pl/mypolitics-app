import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminShellTabs } from "./AdminShellTabs";

describe("<AdminShellTabs />", () => {
  describe("given both parts with the quizzes open", () => {
    it("shows both tabs with the quizzes chosen, and the part as its panel", () => {
      renderWithI18n(
        <AdminShellTabs
          tab="quizzes"
          tabs={["quizzes", "accounts"]}
          onTabChange={vi.fn()}
        >
          <p>Lista</p>
        </AdminShellTabs>,
      );

      expect(
        screen.getByRole("tablist", { name: "Części panelu" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("tab", { name: "Quizy" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(screen.getByRole("tab", { name: "Konta" })).toHaveAttribute(
        "aria-selected",
        "false",
      );
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Lista");
      expect(screen.getByRole("tabpanel")).toHaveAttribute(
        "aria-labelledby",
        "tab-quizzes",
      );
    });
  });

  describe("given the parts in another order", () => {
    it("keeps the order of the panel", () => {
      renderWithI18n(
        <AdminShellTabs
          tab="accounts"
          tabs={["accounts", "quizzes"]}
          onTabChange={vi.fn()}
        >
          <p>Konta</p>
        </AdminShellTabs>,
      );

      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Quizy",
        "Konta",
      ]);
    });
  });

  describe("when the other tab is chosen", () => {
    it("asks for that part", () => {
      const onTabChange = vi.fn();
      renderWithI18n(
        <AdminShellTabs
          tab="quizzes"
          tabs={["quizzes", "accounts"]}
          onTabChange={onTabChange}
        >
          <p>Lista</p>
        </AdminShellTabs>,
      );

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Konta" }));
      fireEvent.click(screen.getByRole("tab", { name: "Konta" }));

      expect(onTabChange).toHaveBeenCalledWith("accounts");
    });
  });
});
