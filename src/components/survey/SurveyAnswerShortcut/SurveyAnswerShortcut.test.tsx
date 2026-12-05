import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SurveyAnswerShortcut } from "./SurveyAnswerShortcut";

describe("<SurveyAnswerShortcut />", () => {
  it("shows the digit in a square block, hidden from assistive technology", () => {
    render(<SurveyAnswerShortcut digit={3} />);

    const badge = screen.getByTestId("survey-answer-shortcut");

    expect(badge).toHaveTextContent(/^3$/);
    expect(badge).toHaveAttribute("aria-hidden", "true");
    expect(badge).toHaveClass("size-6", "rounded-md", "border", "shrink-0");
  });
});
