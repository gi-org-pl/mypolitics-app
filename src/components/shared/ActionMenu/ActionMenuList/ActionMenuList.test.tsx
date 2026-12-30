import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { ActionMenuItem, ActionMenuLayout } from "../ActionMenu.types";
import { ActionMenuList } from "./ActionMenuList";

const ITEMS: ActionMenuItem[] = [
  { key: "try", icon: "play.svg", label: "Wypróbuj", to: "/try" },
  { key: "copy", icon: "copy.svg", label: "Kopia", onSelect: vi.fn() },
];

const render = (
  layout: ActionMenuLayout,
  isFromStart?: boolean,
  items = ITEMS,
) => {
  const onClose = vi.fn();
  const menuRef = createRef<HTMLDivElement>();

  renderWithI18n(
    <MemoryRouter>
      <ActionMenuList
        menuId="menu"
        menuRef={menuRef}
        title="Szkoła marzeń"
        items={items}
        layout={layout}
        isFromStart={isFromStart}
        onClose={onClose}
      />
    </MemoryRouter>,
  );

  return { onClose, menuRef };
};

describe("<ActionMenuList />", () => {
  describe("as a popover", () => {
    it("is a menu named after the title with every item, the first focused", () => {
      const { menuRef } = render("popover");
      const menu = screen.getByRole("menu", { name: "Szkoła marzeń" });

      expect(menu).toBe(menuRef.current);
      expect(screen.getAllByRole("menuitem")).toHaveLength(2);
      expect(screen.getByRole("menuitem", { name: "Wypróbuj" })).toHaveFocus();
      expect(menu).toHaveClass("absolute", "right-0");
    });

    it("hangs from the left edge of a button with words", () => {
      render("popover", true);

      expect(screen.getByRole("menu")).toHaveClass("left-0");
    });
  });

  describe("with a current item further down", () => {
    it("opens with the focus on it", () => {
      render("popover", true, [
        ...ITEMS,
        {
          key: "now",
          icon: "clock.svg",
          label: "Teraz",
          to: "/now",
          isCurrent: true,
        },
      ]);

      expect(screen.getByRole("menuitem", { name: "Teraz" })).toHaveFocus();
    });
  });

  describe("as a sheet", () => {
    it("is a sheet from the bottom headed by the title", () => {
      render("sheet");

      expect(screen.getByRole("menu", { name: "Szkoła marzeń" })).toHaveClass(
        "fixed",
      );
      expect(screen.getByText("Szkoła marzeń")).toBeInTheDocument();
    });

    it("closes on a press on the dimmed page", () => {
      const { onClose } = render("sheet");

      fireEvent.click(
        document.querySelector(".bg-gi-dark-primary\\/40") as Element,
      );

      expect(onClose).toHaveBeenCalled();
    });
  });
});
