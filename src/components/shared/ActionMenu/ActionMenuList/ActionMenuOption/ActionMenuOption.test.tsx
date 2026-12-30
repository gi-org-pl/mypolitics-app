import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ActionMenuOption } from "./ActionMenuOption";

describe("<ActionMenuOption />", () => {
  describe("given an item that leads somewhere", () => {
    it("is a menu item link", () => {
      renderWithI18n(
        <MemoryRouter>
          <ActionMenuOption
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

  describe("given the link of the page it stands on", () => {
    it("is the current one and stands out", () => {
      renderWithI18n(
        <MemoryRouter>
          <ActionMenuOption
            item={{
              key: "2",
              icon: "clock.svg",
              label: "Wersja 2",
              to: "/2",
              isCurrent: true,
            }}
            onClose={vi.fn()}
          />
        </MemoryRouter>,
      );

      const item = screen.getByRole("menuitem", { name: "Wersja 2" });

      expect(item).toHaveAttribute("aria-current", "page");
      expect(item).toHaveClass("aria-[current=page]:bg-gi-ash");
    });
  });

  describe("given an item that acts", () => {
    it("closes the menu, then acts", () => {
      const calls: string[] = [];

      renderWithI18n(
        <ActionMenuOption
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
        <ActionMenuOption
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
