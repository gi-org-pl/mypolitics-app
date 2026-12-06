import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminShell } from "./AdminShell";

describe("<AdminShell />", () => {
  describe("given the quizzes part", () => {
    it("shows the heading, both tabs with the quizzes chosen, and the part", () => {
      renderWithI18n(
        <AdminShell tab="quizzes" onTabChange={vi.fn()}>
          <p>Lista</p>
        </AdminShell>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Moderacja" }),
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
    });

    it("names the panel by its tab", () => {
      renderWithI18n(
        <AdminShell tab="quizzes" onTabChange={vi.fn()}>
          <p>Lista</p>
        </AdminShell>,
      );

      expect(screen.getByRole("tabpanel")).toHaveAttribute(
        "aria-labelledby",
        "tab-quizzes",
      );
    });
  });

  describe("when the other tab is chosen", () => {
    it("asks for that part", () => {
      const onTabChange = vi.fn();
      renderWithI18n(
        <AdminShell tab="quizzes" onTabChange={onTabChange}>
          <p>Lista</p>
        </AdminShell>,
      );

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Konta" }));
      fireEvent.click(screen.getByRole("tab", { name: "Konta" }));

      expect(onTabChange).toHaveBeenCalledWith("accounts");
    });
  });
});
