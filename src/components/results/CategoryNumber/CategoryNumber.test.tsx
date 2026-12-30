import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CategoryNumber } from "./CategoryNumber";

describe("<CategoryNumber />", () => {
  it("writes the number in the category's colour, unseen by a screen reader", () => {
    render(<CategoryNumber number={2} color="var(--gi-category-2)" />);

    const number = screen.getByTestId("category-number");

    expect(number).toHaveTextContent("2");
    expect(number.style.backgroundColor).toBe("var(--gi-category-2)");
    expect(number).toHaveAttribute("aria-hidden", "true");
  });
});
