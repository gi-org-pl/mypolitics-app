import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SurveyAnswerShortcut } from "./SurveyAnswerShortcut";

describe("<SurveyAnswerShortcut />", () => {
  it("shows the digit in a square block, hidden from assistive technology", () => {
    render(<SurveyAnswerShortcut label={3} />);

    const badge = screen.getByTestId("survey-answer-shortcut");

    expect(badge).toHaveTextContent(/^3$/);
    expect(badge).toHaveAttribute("aria-hidden", "true");
    expect(badge).toHaveClass(
      "h-6",
      "min-w-6",
      "rounded-md",
      "border",
      "shrink-0",
    );
  });

  it("grows with a word", () => {
    render(<SurveyAnswerShortcut label="Spacja" />);

    expect(screen.getByTestId("survey-answer-shortcut")).toHaveTextContent(
      /^Spacja$/,
    );
    expect(screen.getByTestId("survey-answer-shortcut")).toHaveClass("px-1");
  });
});
