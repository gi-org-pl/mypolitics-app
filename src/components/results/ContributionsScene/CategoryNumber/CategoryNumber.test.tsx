import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";

import { CategoryNumber } from "./CategoryNumber";

describe("<CategoryNumber />", () => {
  it("writes the number in the category's colour, unseen by a screen reader", () => {
    render(<CategoryNumber arrow={RESULT_ARROWS[0]} />);

    const number = screen.getByTestId("category-number");

    expect(number).toHaveTextContent("1");
    expect(number.style.backgroundColor).toBe(RESULT_ARROWS[0].color);
    expect(number).toHaveAttribute("aria-hidden", "true");
  });

  describe("given a category left out", () => {
    it("turns grey", () => {
      render(<CategoryNumber arrow={RESULT_ARROWS[0]} isMuted />);

      expect(screen.getByTestId("category-number").style.backgroundColor).toBe(
        "var(--gi-dark-gray)",
      );
    });
  });
});
