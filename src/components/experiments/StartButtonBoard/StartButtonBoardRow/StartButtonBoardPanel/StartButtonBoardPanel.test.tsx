import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartButtonBoardPanel } from "./StartButtonBoardPanel";

describe("<StartButtonBoardPanel />", () => {
  describe("on a dark surface", () => {
    it("shows the round and the long white button on the dark teal", () => {
      const { container } = renderWithI18n(
        <StartButtonBoardPanel
          concept="progress"
          surface="dark"
          isMotionReduced
        />,
      );
      const buttons = screen.getAllByRole("button");

      expect(container.firstElementChild).toHaveClass("bg-mp-dark-teal");
      expect(
        buttons.map((button) => button.getAttribute("aria-label")),
      ).toEqual(["Rozpocznij quiz", null]);
      for (const button of buttons) expect(button).toHaveClass("bg-white");
    });
  });

  describe("on a light surface", () => {
    it("shows teal buttons on a white card", () => {
      const { container } = renderWithI18n(
        <StartButtonBoardPanel
          concept="bars"
          surface="light"
          isMotionReduced
        />,
      );

      expect(container.firstElementChild).toHaveClass("bg-white");
      for (const button of screen.getAllByRole("button"))
        expect(button).toHaveClass("bg-gi-primary");
    });
  });
});
