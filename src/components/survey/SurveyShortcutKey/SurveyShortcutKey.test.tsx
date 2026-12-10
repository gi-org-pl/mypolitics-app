import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyShortcutKey } from "./SurveyShortcutKey";

describe("<SurveyShortcutKey />", () => {
  it.each([
    ["ArrowLeft", false],
    ["ArrowRight", true],
  ] as const)(
    "draws %s as the arrow icon, not a character",
    (shortcut, isTurned) => {
      renderWithI18n(<SurveyShortcutKey shortcut={shortcut} />);

      const arrow = screen.getByTestId("survey-shortcut-arrow");

      expect(screen.getByTestId("survey-answer-shortcut")).toHaveTextContent(
        "",
      );
      expect(arrow.classList.contains("rotate-180")).toBe(isTurned);
    },
  );

  it.each([
    ["Space", "Spacja"],
    ["Backspace", "Backspace"],
  ] as const)("writes %s as a word", (shortcut, word) => {
    renderWithI18n(<SurveyShortcutKey shortcut={shortcut} />);

    expect(screen.getByTestId("survey-answer-shortcut")).toHaveTextContent(
      new RegExp(`^${word}$`),
    );
  });

  it("hangs below a control when asked", () => {
    renderWithI18n(<SurveyShortcutKey shortcut="Space" placement="below" />);

    expect(screen.getByTestId("survey-shortcut-below")).toHaveClass(
      "absolute",
      "top-full",
    );
    expect(screen.getByTestId("survey-shortcut-below")).toContainElement(
      screen.getByTestId("survey-answer-shortcut"),
    );
  });

  it("stays in the flow by default", () => {
    renderWithI18n(<SurveyShortcutKey shortcut="Space" />);

    expect(screen.queryByTestId("survey-shortcut-below")).toBeNull();
  });
});
