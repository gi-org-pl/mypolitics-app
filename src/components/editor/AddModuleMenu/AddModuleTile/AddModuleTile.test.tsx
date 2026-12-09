import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AddModuleTile } from "./AddModuleTile";
import type { AddModuleTileProps } from "./AddModuleTile.types";

const LINE = "Cechy zdobyte w odpowiedziach";

const renderTile = (props: Partial<AddModuleTileProps> = {}) => {
  const onAdd = vi.fn();

  renderWithI18n(
    <ul>
      <AddModuleTile
        type="traits"
        name="Cechy"
        line={LINE}
        isAdded={false}
        onAdd={onAdd}
        {...props}
      />
    </ul>,
  );

  return onAdd;
};

describe("<AddModuleTile />", () => {
  describe("given a type that can be added", () => {
    it("shows its picture, and its name and line in one button", () => {
      renderTile();

      expect(screen.getByTestId("module-illustration")).toBeInTheDocument();
      const button = screen.getByRole("button", { name: "Cechy" });

      expect(button).toBeEnabled();
      expect(button).toHaveAccessibleDescription(LINE);
    });

    it("keeps the picture out of the button's name and of the presses", () => {
      renderTile();

      const picture = screen
        .getByTestId("module-illustration")
        .closest("[inert]") as HTMLElement;

      expect(picture).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByRole("button")).not.toContainElement(picture);
    });

    describe("when it is pressed", () => {
      it("adds it", () => {
        const onAdd = renderTile();

        fireEvent.click(screen.getByRole("button"));

        expect(onAdd).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe("given a type the quiz already has", () => {
    it("is dimmed, marked Dodany in place of its line, and not offered", () => {
      const onAdd = renderTile({
        type: "header",
        name: "Nagłówek",
        isAdded: true,
      });

      const button = screen.getByRole("button", { name: "Nagłówek" });
      fireEvent.click(button);

      expect(button).toBeDisabled();
      expect(button).toHaveAccessibleDescription("Dodany");
      expect(button.closest("li")).toHaveClass("opacity-55");
      expect(screen.queryByText(LINE)).toBeNull();
      expect(onAdd).not.toHaveBeenCalled();
    });
  });
});
