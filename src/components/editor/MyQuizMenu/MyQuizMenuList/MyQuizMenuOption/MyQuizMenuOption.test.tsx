import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizMenuOption } from "./MyQuizMenuOption";

describe("<MyQuizMenuOption />", () => {
  describe("given an item that leads somewhere", () => {
    it("is a menu item link", () => {
      renderWithI18n(
        <MemoryRouter>
          <MyQuizMenuOption
            item={{ key: "try", icon: "play.svg", label: "Wypróbuj", to: "/x" }}
            onClose={vi.fn()}
          />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("menuitem", { name: "Wypróbuj" }),
      ).toHaveAttribute("href", "/x");
    });
  });

  describe("given an item that acts", () => {
    it("closes the menu, then acts", () => {
      const calls: string[] = [];

      renderWithI18n(
        <MyQuizMenuOption
          item={{
            key: "copy",
            icon: "copy.svg",
            label: "Kopia na tym urządzeniu",
            onSelect: () => calls.push("select"),
          }}
          onClose={() => calls.push("close")}
        />,
      );

      fireEvent.click(
        screen.getByRole("menuitem", { name: "Kopia na tym urządzeniu" }),
      );

      expect(calls).toEqual(["close", "select"]);
    });
  });

  describe("given an item that deletes", () => {
    it("is red", () => {
      renderWithI18n(
        <MyQuizMenuOption
          item={{
            key: "delete",
            icon: "trash.svg",
            label: "Usuń",
            isDanger: true,
            onSelect: vi.fn(),
          }}
          onClose={vi.fn()}
        />,
      );

      expect(screen.getByRole("menuitem", { name: "Usuń" })).toHaveClass(
        "text-gi-red",
      );
      expect(screen.getByRole("menuitem", { name: "Usuń" })).not.toHaveClass(
        "text-gi-primary",
      );
    });
  });
});
