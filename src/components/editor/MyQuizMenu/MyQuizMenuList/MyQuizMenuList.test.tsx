import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuizLayout } from "@/types/my-quizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizMenuList } from "./MyQuizMenuList";

const render = (layout: MyQuizLayout) => {
  const onClose = vi.fn();
  const menuRef = createRef<HTMLDivElement>();

  renderWithI18n(
    <MemoryRouter>
      <MyQuizMenuList
        menuId="menu"
        menuRef={menuRef}
        title="Szkoła marzeń"
        items={[
          { key: "try", icon: "play.svg", label: "Wypróbuj", to: "/try" },
          { key: "copy", icon: "copy.svg", label: "Kopia", onSelect: vi.fn() },
        ]}
        layout={layout}
        onClose={onClose}
      />
    </MemoryRouter>,
  );

  return { onClose, menuRef };
};

describe("<MyQuizMenuList />", () => {
  describe("given a card", () => {
    it("is a menu named after the quiz with every item, the first focused", () => {
      const { menuRef } = render("card");
      const menu = screen.getByRole("menu", { name: "Szkoła marzeń" });

      expect(menu).toBe(menuRef.current);
      expect(screen.getAllByRole("menuitem")).toHaveLength(2);
      expect(screen.getByRole("menuitem", { name: "Wypróbuj" })).toHaveFocus();
      expect(menu).toHaveClass("absolute");
    });
  });

  describe("given a phone's row", () => {
    it("is a sheet from the bottom headed by the title", () => {
      render("row");

      expect(screen.getByRole("menu", { name: "Szkoła marzeń" })).toHaveClass(
        "fixed",
      );
      expect(screen.getByText("Szkoła marzeń")).toBeInTheDocument();
    });

    it("closes on a press on the dimmed page", () => {
      const { onClose } = render("row");

      fireEvent.click(
        document.querySelector(".bg-gi-dark-primary\\/40") as Element,
      );

      expect(onClose).toHaveBeenCalled();
    });
  });
});
