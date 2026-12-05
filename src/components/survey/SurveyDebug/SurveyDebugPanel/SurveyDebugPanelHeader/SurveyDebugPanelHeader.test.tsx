import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugPanelHeader } from "./SurveyDebugPanelHeader";

describe("<SurveyDebugPanelHeader />", () => {
  it("names the panel", () => {
    renderWithI18n(
      <SurveyDebugPanelHeader isOpen contentId="content" onToggle={vi.fn()} />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Tryb debugowania" }),
    ).toBeInTheDocument();
  });

  describe("given an open panel", () => {
    it("offers to fold it, and says what it controls", () => {
      renderWithI18n(
        <SurveyDebugPanelHeader
          isOpen
          contentId="content"
          onToggle={vi.fn()}
        />,
      );

      const button = screen.getByRole("button", { name: "Zwiń" });

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(button).toHaveAttribute("aria-controls", "content");
    });
  });

  describe("given a folded panel", () => {
    it("offers to open it", () => {
      renderWithI18n(
        <SurveyDebugPanelHeader
          isOpen={false}
          contentId="content"
          onToggle={vi.fn()}
        />,
      );

      expect(screen.getByRole("button", { name: "Rozwiń" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });
  });

  describe("when the button is pressed", () => {
    it("toggles the panel", () => {
      const onToggle = vi.fn();

      renderWithI18n(
        <SurveyDebugPanelHeader
          isOpen
          contentId="content"
          onToggle={onToggle}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Zwiń" }));

      expect(onToggle).toHaveBeenCalledTimes(1);
    });
  });
});
