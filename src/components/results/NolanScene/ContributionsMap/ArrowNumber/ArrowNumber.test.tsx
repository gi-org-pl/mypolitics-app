import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";

import { getBadgePosition } from "../utils/getBadgePosition";
import { ArrowNumber } from "./ArrowNumber";

const FROM = { x: 10, y: 50 };
const TO = { x: 60, y: 50 };

const renderNumber = (isHidden = false, isMuted = false) => {
  render(
    <ArrowNumber
      arrow={RESULT_ARROWS[0]}
      from={FROM}
      to={TO}
      isHidden={isHidden}
      isMuted={isMuted}
    />,
  );

  return screen.getByTestId("contributions-arrow-number");
};

describe("<ArrowNumber />", () => {
  it("stands beside its arrow", () => {
    const { x, y } = getBadgePosition(FROM, TO);
    const number = renderNumber();

    expect(number).toHaveTextContent("1");
    expect(number).toHaveStyle({ left: `${x}%`, top: `${y}%` });
    expect(number).not.toHaveClass("opacity-0");
  });

  describe("given an arrow that is hidden", () => {
    it("goes with it", () => {
      expect(renderNumber(true)).toHaveClass("scale-0", "opacity-0");
    });
  });

  describe("given an arrow beside the picked one", () => {
    it("steps back", () => {
      expect(renderNumber(false, true)).toHaveClass("opacity-25");
    });
  });
});
