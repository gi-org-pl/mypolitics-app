import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { AccountIconButton } from "./AccountIconButton";

describe("<AccountIconButton />", () => {
  describe("given a press", () => {
    it("is a button named by its label, with the label as its tooltip", () => {
      const onPress = vi.fn();

      render(
        <AccountIconButton
          label="Zmień imię"
          icon="/pencil.svg"
          onPress={onPress}
        />,
      );
      const button = screen.getByRole("button", { name: "Zmień imię" });
      fireEvent.click(button);

      expect(button).toHaveAttribute("title", "Zmień imię");
      expect(button).toHaveAttribute("type", "button");
      expect(onPress).toHaveBeenCalledOnce();
    });

    it("draws the icon in the given size", () => {
      render(
        <AccountIconButton label="Zapisz" icon="/tick.svg" iconSize={22} />,
      );

      expect(
        screen.getByRole("button", { name: "Zapisz" }).querySelector("span"),
      ).toHaveStyle({ width: "22px", height: "22px" });
    });

    it("hands its element to the ref", () => {
      const ref = createRef<HTMLButtonElement>();

      render(
        <AccountIconButton label="Zmień" icon="/pencil.svg" buttonRef={ref} />,
      );

      expect(ref.current).toBe(screen.getByRole("button", { name: "Zmień" }));
    });
  });

  describe("given it sends a form", () => {
    it("is a submit button", () => {
      render(
        <AccountIconButton label="Zapisz" icon="/tick.svg" htmlType="submit" />,
      );

      expect(screen.getByRole("button", { name: "Zapisz" })).toHaveAttribute(
        "type",
        "submit",
      );
    });
  });

  describe("given its request is on the way", () => {
    it("cannot be pressed", () => {
      const onPress = vi.fn();

      render(
        <AccountIconButton
          label="Zapisz"
          icon="/tick.svg"
          isBusy
          onPress={onPress}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Zapisz" }));

      expect(screen.getByRole("button", { name: "Zapisz" })).toBeDisabled();
      expect(onPress).not.toHaveBeenCalled();
    });
  });

  describe("given a page to go to", () => {
    it("is a link to it, named by its label", () => {
      render(
        <MemoryRouter>
          <AccountIconButton
            label="Otwórz Regulamin"
            icon="/link.svg"
            to="/terms"
          />
        </MemoryRouter>,
      );

      const link = screen.getByRole("link", { name: "Otwórz Regulamin" });
      expect(link).toHaveAttribute("href", "/terms");
      expect(link).toHaveAttribute("title", "Otwórz Regulamin");
    });
  });
});
