import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminShell } from "./AdminShell";

describe("<AdminShell />", () => {
  describe("given an admin, with every part", () => {
    it("shows the heading, the tab of each part, and the open part", () => {
      renderWithI18n(
        <AdminShell tab="quizzes" onTabChange={vi.fn()}>
          <p>Lista</p>
        </AdminShell>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
        "Quizy",
        "Statystyki",
        "Konta",
      ]);
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Lista");
    });
  });

  describe("given one part only", () => {
    it("shows the heading and the part, without tabs", () => {
      renderWithI18n(
        <AdminShell tab="quizzes" tabs={["quizzes"]} onTabChange={vi.fn()}>
          <p>Lista</p>
        </AdminShell>,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Moderacja" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
      expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
      expect(screen.getByText("Lista")).toBeInTheDocument();
    });
  });
});
