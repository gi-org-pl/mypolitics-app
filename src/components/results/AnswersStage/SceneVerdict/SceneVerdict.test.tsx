import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SceneVerdict } from "./SceneVerdict";

const drawVerdict = (isShown: boolean) => {
  render(<SceneVerdict verdict="Masz ją" rule="Zasada." isShown={isShown} />);

  return screen.getByRole("status");
};

describe("<SceneVerdict />", () => {
  describe("given the picture stopped", () => {
    it("shows the result and why it is so", () => {
      const verdict = drawVerdict(true);

      expect(verdict).toHaveTextContent("Masz jąZasada.");
      expect(verdict).not.toHaveClass("opacity-0");
    });
  });

  describe("given the picture still moves", () => {
    it("keeps its room without giving the result away", () => {
      expect(drawVerdict(false)).toHaveClass("opacity-0");
    });

    it("hides at once, without a fade that would show the new words", () => {
      expect(drawVerdict(false)).not.toHaveClass("transition-opacity");
    });
  });
});
