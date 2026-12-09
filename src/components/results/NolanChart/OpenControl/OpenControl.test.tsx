import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { TURN_CLASS_NAME } from "@/constants/motion";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { OpenControl } from "./OpenControl";

describe("<OpenControl />", () => {
  describe("given a closed card", () => {
    it("offers to show the axes", () => {
      renderWithI18n(
        <OpenControl isOpen={false} controlsId="rows" onToggle={vi.fn()} />,
      );

      const control = screen.getByRole("button", { name: "Pokaż osie" });

      expect(control).toHaveAttribute("aria-expanded", "false");
      expect(control).not.toHaveAttribute("aria-controls");
      expect(control).toHaveClass("border-t");
      expect(control.querySelector("img")).not.toHaveClass("rotate-180");
    });
  });

  describe("given an open card", () => {
    it("offers to hide the axes and points at the rows", () => {
      renderWithI18n(
        <OpenControl isOpen controlsId="rows" onToggle={vi.fn()} />,
      );

      const control = screen.getByRole("button", { name: "Ukryj osie" });

      expect(control).toHaveAttribute("aria-expanded", "true");
      expect(control).toHaveAttribute("aria-controls", "rows");
      expect(control).toHaveClass("bg-gi-ash");
      expect(control.querySelector("img")).toHaveClass("rotate-180");
    });
  });

  describe("when pressed", () => {
    it("asks to toggle, without passing the event on", () => {
      const onToggle = vi.fn();

      renderWithI18n(
        <OpenControl isOpen={false} controlsId="rows" onToggle={onToggle} />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onToggle).toHaveBeenCalledTimes(1);
      expect(onToggle).toHaveBeenCalledWith();
    });
  });

  it("is a native button with a pressable area taller than the strip", () => {
    renderWithI18n(
      <OpenControl isOpen={false} controlsId="rows" onToggle={vi.fn()} />,
    );

    const control = screen.getByRole("button");

    expect(control.tagName).toBe("BUTTON");
    expect(control).toHaveAttribute("type", "button");
    expect(control).toHaveClass("h-[33px]", "before:-top-3");
  });

  describe("when the card opens or closes", () => {
    it("turns its chevron instead of flipping it", () => {
      const { rerender } = renderWithI18n(
        <OpenControl isOpen={false} controlsId="rows" onToggle={vi.fn()} />,
      );
      const chevron = () =>
        screen.getByRole("button").querySelector("img") as HTMLElement;

      expect(chevron()).toHaveClass(...TURN_CLASS_NAME.split(" "));

      rerender(
        <I18nProvider i18n={i18n}>
          <OpenControl isOpen controlsId="rows" onToggle={vi.fn()} />
        </I18nProvider>,
      );

      expect(chevron()).toHaveClass(
        "rotate-180",
        ...TURN_CLASS_NAME.split(" "),
      );
    });
  });

  describe("given a ref", () => {
    it("hands it the control, so the chart can keep it in view", () => {
      const ref = createRef<HTMLButtonElement>();

      renderWithI18n(
        <OpenControl
          ref={ref}
          isOpen={false}
          controlsId="rows"
          onToggle={vi.fn()}
        />,
      );

      expect(ref.current).toBe(screen.getByRole("button"));
    });
  });
});
