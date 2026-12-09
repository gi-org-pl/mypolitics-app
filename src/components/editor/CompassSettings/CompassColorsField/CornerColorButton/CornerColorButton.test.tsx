import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CornerColorButton } from "./CornerColorButton";

const renderButton = (
  props: Partial<Parameters<typeof CornerColorButton>[0]> = {},
) => {
  const onPick = vi.fn();
  const onKeyDown = vi.fn();

  renderWithI18n(
    <div onKeyDown={onKeyDown}>
      <CornerColorButton
        name="lewa góra"
        color={ORIENTATION_PALETTE[21]}
        onPick={onPick}
        {...props}
      />
    </div>,
  );

  return { onPick, onKeyDown };
};

const button = () =>
  screen.getByRole("button", { name: "Kolor ćwiartki: lewa góra" });

describe("<CornerColorButton />", () => {
  describe("given a closed palette", () => {
    it("is a collapsed button named after the corner, with the name under it", () => {
      renderButton();

      expect(button()).toHaveAttribute("aria-expanded", "false");
      expect(button()).not.toHaveAttribute("aria-controls");
      expect(screen.getByText("lewa góra")).toBeInTheDocument();
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });

  describe("when it is pressed on a computer", () => {
    it("opens the palette next to it, titled after the corner", () => {
      renderButton();

      fireEvent.click(button());

      const menu = screen.getByRole("menu", {
        name: "Kolor ćwiartki: lewa góra",
      });

      expect(button()).toHaveAttribute("aria-expanded", "true");
      expect(button()).toHaveAttribute("aria-controls", menu.id);
      expect(menu).toHaveClass("right-0");
      expect(screen.queryByTestId("color-choice-backdrop")).toBeNull();
    });

    it("rings the colour the corner has", () => {
      renderButton();

      fireEvent.click(button());

      expect(
        screen.getByRole("menuitemradio", { name: "Niebieski" }),
      ).toHaveAttribute("aria-checked", "true");
    });

    it("rings no colour when the corner's colour is not in the palette", () => {
      renderButton({ color: "oklch(70.4% 0.191 22.216)" });

      fireEvent.click(button());

      expect(
        screen
          .getAllByRole("menuitemradio")
          .some((item) => item.getAttribute("aria-checked") === "true"),
      ).toBe(false);
    });
  });

  describe("when it is pressed on a phone", () => {
    it("opens a sheet over a backdrop", () => {
      renderButton({ isPhone: true });

      fireEvent.click(button());

      expect(screen.getByTestId("color-choice-backdrop")).toBeInTheDocument();
      expect(screen.getByRole("menu")).toHaveClass("bottom-0");
    });

    it("closes with the sheet's cross", () => {
      renderButton({ isPhone: true });

      fireEvent.click(button());
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(screen.queryByTestId("color-choice-backdrop")).toBeNull();
    });
  });

  describe("when a colour is picked", () => {
    it("hands its hex on, closes and gives the focus back", () => {
      const { onPick } = renderButton();

      fireEvent.click(button());
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Zielony" }));

      expect(onPick).toHaveBeenCalledWith(ORIENTATION_PALETTE[18]);
      expect(onPick.mock.calls[0][0]).toMatch(/^#[\dA-F]{6}$/i);
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(button()).toHaveFocus();
    });
  });

  describe("when Escape is pressed in the open palette", () => {
    it("closes only the palette", () => {
      const { onKeyDown } = renderButton();

      fireEvent.click(button());
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(onKeyDown).not.toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed with the palette closed", () => {
    it("lets the settings around it close", () => {
      const { onKeyDown } = renderButton();

      fireEvent.keyDown(button(), { key: "Escape" });

      expect(onKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("when another key is pressed in the open palette", () => {
    it("lets it through", () => {
      const { onKeyDown } = renderButton();

      fireEvent.click(button());
      fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowRight" });

      expect(onKeyDown).toHaveBeenCalledTimes(1);
    });
  });
});
