import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyShortcutButton } from "./SurveyShortcutButton";

const getButton = () => screen.getByRole("button", { name: /Pomiń/ });

describe("<SurveyShortcutButton />", () => {
  describe("given a button of a key", () => {
    it("names the key for assistive technology", () => {
      renderWithI18n(
        <SurveyShortcutButton shortcut="ArrowRight">
          Pomiń
        </SurveyShortcutButton>,
      );

      expect(getButton()).toHaveAttribute("aria-keyshortcuts", "ArrowRight");
    });

    it("is pressed by the key", () => {
      const onClick = vi.fn();
      renderWithI18n(
        <SurveyShortcutButton shortcut="ArrowRight" onClick={onClick}>
          Pomiń
        </SurveyShortcutButton>,
      );

      fireEvent.keyDown(window, { code: "ArrowRight" });

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("is not pressed by the key while disabled", () => {
      const onClick = vi.fn();
      renderWithI18n(
        <SurveyShortcutButton shortcut="ArrowRight" disabled onClick={onClick}>
          Pomiń
        </SurveyShortcutButton>,
      );

      fireEvent.keyDown(window, { code: "ArrowRight" });

      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("while Ctrl is held", () => {
    it("shows the key after the label", () => {
      renderWithI18n(
        <SurveyShortcutButton shortcut="Backspace">Pomiń</SurveyShortcutButton>,
      );

      expect(screen.queryByTestId("survey-answer-shortcut")).toBeNull();

      fireEvent.keyDown(window, { key: "Control" });

      expect(screen.getByTestId("survey-answer-shortcut")).toHaveTextContent(
        "Backspace",
      );
      expect(getButton()).not.toHaveClass("relative");
    });

    it("shows the key of an icon button over its bottom edge", () => {
      renderWithI18n(
        <SurveyShortcutButton
          shortcut="ArrowLeft"
          hintPlacement="below"
          aria-label="Pomiń"
          isIconButton
        />,
      );

      fireEvent.keyDown(window, { key: "Control" });

      expect(getButton()).toHaveClass("relative");
      expect(screen.getByTestId("survey-shortcut-below")).toBeInTheDocument();
    });
  });
});
