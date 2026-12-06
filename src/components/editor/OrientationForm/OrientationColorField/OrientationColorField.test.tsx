import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationColorField } from "./OrientationColorField";

const renderField = (
  props: Partial<Parameters<typeof OrientationColorField>[0]> = {},
) => {
  const onChange = vi.fn();
  const onKeyDown = vi.fn();

  renderWithI18n(
    <div onKeyDown={onKeyDown}>
      <span id="color-label">Kolor</span>
      <OrientationColorField
        labelId="color-label"
        value={22}
        onChange={onChange}
        {...props}
      />
    </div>,
  );

  return { onChange, onKeyDown };
};

const button = () => screen.getByRole("button", { name: /Kolor/ });

describe("<OrientationColorField />", () => {
  describe("given a palette colour", () => {
    it("is a button named by the label and the colour's name", () => {
      renderField();

      expect(button()).toHaveAccessibleName("Kolor Niebieski");
      expect(button()).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("given a colour the app cannot draw", () => {
    it("says there is no colour", () => {
      renderField({ value: "" });

      expect(button()).toHaveAccessibleName("Kolor Brak koloru");
    });
  });

  describe("when a colour is picked", () => {
    it("changes the colour, closes and gives the focus back", () => {
      const { onChange } = renderField();

      fireEvent.click(button());
      expect(button()).toHaveAttribute("aria-expanded", "true");
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Zielony" }));

      expect(onChange).toHaveBeenCalledWith(19);
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(button()).toHaveFocus();
    });
  });

  describe("when Escape is pressed in the open choice", () => {
    it("closes only the choice", () => {
      const { onKeyDown } = renderField();

      fireEvent.click(button());
      fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      expect(onKeyDown).not.toHaveBeenCalled();
    });
  });

  describe("when Escape is pressed with the choice closed", () => {
    it("lets the form around it close", () => {
      const { onKeyDown } = renderField();

      fireEvent.keyDown(button(), { key: "Escape" });

      expect(onKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a phone", () => {
    it("opens the choice as a sheet over a backdrop, closed by a press on it", () => {
      renderField({ isPhone: true });

      fireEvent.click(button());
      expect(
        screen.getByRole("button", { name: "Zamknij" }),
      ).toBeInTheDocument();
      fireEvent.mouseDown(screen.getByTestId("color-choice-backdrop"));

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("closes with the sheet's cross", () => {
      renderField({ isPhone: true });

      fireEvent.click(button());
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
  });
});
