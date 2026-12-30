import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ActionMenu } from "./ActionMenu";

const render = (isBusy = false) => {
  const onSelect = vi.fn();

  renderWithI18n(
    <ActionMenu
      title="Szkoła marzeń"
      items={[{ key: "copy", icon: "copy.svg", label: "Kopia", onSelect }]}
      layout="popover"
      isBusy={isBusy}
    />,
  );

  return {
    onSelect,
    button: screen.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
  };
};

describe("<ActionMenu />", () => {
  describe("given something to act on", () => {
    it("is a closed button named after it", () => {
      const { button } = render();

      expect(button).toHaveAttribute("aria-haspopup", "menu");
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when an item of the open menu is chosen", () => {
    it("acts and closes the menu", () => {
      const { button, onSelect } = render();

      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-expanded", "true");
      fireEvent.click(screen.getByRole("menuitem", { name: "Kopia" }));

      expect(onSelect).toHaveBeenCalledOnce();
      expect(screen.queryByRole("menu")).toBeNull();
    });
  });

  describe("when Escape is pressed in the open menu", () => {
    it("closes it and gives the focus back to the button", () => {
      const { button } = render();

      fireEvent.click(button);
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
      expect(button).toHaveFocus();
    });
  });

  describe("while a task runs", () => {
    it("is busy and opens nothing", () => {
      const { button } = render(true);

      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });
  });
});
