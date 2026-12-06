import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizHowItWorksResultIcon } from "./QuizHowItWorksResultIcon";

describe("<QuizHowItWorksResultIcon />", () => {
  it("draws on a rounded ash square, hidden from assistive technology", () => {
    const { container } = render(<QuizHowItWorksResultIcon />);
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg?.querySelector("rect")).toHaveClass("fill-gi-ash");
    expect(svg?.children.length).toBeGreaterThan(2);
  });
});
