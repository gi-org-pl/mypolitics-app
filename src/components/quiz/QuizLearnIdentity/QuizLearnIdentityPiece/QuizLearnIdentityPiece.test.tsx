import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLearnIdentityPiece } from "./QuizLearnIdentityPiece";

const PIECE = {
  x: -118,
  y: -64,
  width: 76,
  height: 44,
  radius: 22,
  rotation: -18,
};

describe("<QuizLearnIdentityPiece />", () => {
  describe("while apart", () => {
    it("stands at its place, in its colour", () => {
      const { container } = render(
        <QuizLearnIdentityPiece
          piece={PIECE}
          color="#945ba4"
          isGathered={false}
        />,
      );
      const piece = container.firstElementChild;

      expect(piece).toHaveStyle({
        "--piece-x": "-118px",
        "--piece-y": "-64px",
        "--piece-color": "#945ba4",
      });
      expect(piece).not.toHaveClass("opacity-0");
    });
  });

  describe("once gathered", () => {
    it("has joined the middle and faded", () => {
      const { container } = render(
        <QuizLearnIdentityPiece piece={PIECE} color="#945ba4" isGathered />,
      );

      expect(container.firstElementChild).toHaveClass("opacity-0");
    });
  });
});
