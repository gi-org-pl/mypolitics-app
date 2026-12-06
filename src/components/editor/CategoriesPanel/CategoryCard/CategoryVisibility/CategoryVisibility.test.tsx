import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CategoryVisibility } from "./CategoryVisibility";

const renderEye = (isHidden: boolean) => {
  const onChange = vi.fn();

  renderWithI18n(
    <CategoryVisibility
      name="Transport"
      isHidden={isHidden}
      onChange={onChange}
    />,
  );

  return {
    onChange,
    eye: screen.getByRole("button", {
      name: "Widoczna dla uczestnika: Transport",
    }),
  };
};

describe("<CategoryVisibility />", () => {
  describe("given a visible category", () => {
    it("is pressed with an open eye, and hides it", () => {
      const { onChange, eye } = renderEye(false);

      expect(eye.getAttribute("aria-pressed")).toBe("true");
      expect(eye.getAttribute("title")).toBe("Widoczna dla uczestnika");

      fireEvent.click(eye);

      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe("given a hidden category", () => {
    it("is not pressed, with a crossed eye, and shows it", () => {
      const { onChange, eye } = renderEye(true);

      expect(eye.getAttribute("aria-pressed")).toBe("false");
      expect(eye.getAttribute("title")).toBe("Ukryta przed uczestnikiem");
      // The crossed eye: the eye's outline dimmed, under a stroke.
      expect((eye.firstElementChild as HTMLElement).style.maskImage).toContain(
        "stroke-opacity",
      );

      fireEvent.click(eye);

      expect(onChange).toHaveBeenCalledWith(false);
    });
  });
});
