import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { NolanIllustrationQuadrant } from "./NolanIllustrationQuadrant";

describe("<NolanIllustrationQuadrant />", () => {
  it("is a button named after its quadrant, with a pointer cursor and a focus ring", () => {
    renderWithI18n(
      <NolanIllustrationQuadrant
        quadrant="bottomLeft"
        isCurrent={false}
        onChoose={vi.fn()}
      />,
    );

    const button = screen.getByRole("button", { name: "Lewa dolna ćwiartka" });

    expect(button).toHaveAttribute("type", "button");
    expect(button).toHaveAttribute("aria-pressed", "false");
    expect(button).toHaveClass("cursor-pointer", "focus-visible:ring-[3px]");
  });

  it("says that the dot is in it", () => {
    renderWithI18n(
      <NolanIllustrationQuadrant
        quadrant="topRight"
        isCurrent
        onChoose={vi.fn()}
      />,
    );

    expect(
      screen.getByRole("button", { name: "Prawa górna ćwiartka" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  describe("when pressed", () => {
    it("sends the dot to its quadrant", () => {
      const onChoose = vi.fn();

      renderWithI18n(
        <NolanIllustrationQuadrant
          quadrant="topLeft"
          isCurrent={false}
          onChoose={onChoose}
        />,
      );

      fireEvent.click(screen.getByRole("button"));

      expect(onChoose).toHaveBeenCalledExactlyOnceWith("topLeft");
    });
  });
});
