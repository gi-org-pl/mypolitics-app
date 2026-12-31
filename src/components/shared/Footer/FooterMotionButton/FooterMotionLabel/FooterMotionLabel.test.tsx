import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import pauseIcon from "@/assets/icons/pause.svg";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";

import { FooterMotionLabel } from "./FooterMotionLabel";

describe("<FooterMotionLabel />", () => {
  describe("given a sign and words", () => {
    it("shows both, and only the words are read", () => {
      render(
        <button type="button">
          <FooterMotionLabel icon={pauseIcon} className="motion-reduce:hidden">
            Zatrzymaj
          </FooterMotionLabel>
        </button>,
      );

      const icon = screen.getByText("Zatrzymaj")
        .firstElementChild as HTMLElement;

      expect(screen.getByRole("button")).toHaveAccessibleName("Zatrzymaj");
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon).toHaveClass(...BUTTON_ICON_MASK_CLASS_NAME.split(" "));
      expect(icon.style.maskImage).toBe(`url("${pauseIcon}")`);
    });

    it("is hidden in the state of movement it is given", () => {
      render(
        <FooterMotionLabel icon={pauseIcon} className="motion-reduce:hidden">
          Zatrzymaj
        </FooterMotionLabel>,
      );

      expect(screen.getByText("Zatrzymaj")).toHaveClass("motion-reduce:hidden");
    });
  });
});
