import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTabs } from "./EditorTabs";

const COUNTS = { basics: 0, questions: 2, results: 1 };

describe("<EditorTabs />", () => {
  describe("given the open tab and the counts", () => {
    it("lists the three tabs with what is left on them", () => {
      renderWithI18n(
        <EditorTabs tab="questions" counts={COUNTS} onChange={vi.fn()} />,
      );

      expect(
        screen.getByRole("tablist", { name: "Części quizu" }),
      ).toBeVisible();
      expect(screen.getByRole("tab", { name: "Podstawy" })).toHaveAttribute(
        "aria-selected",
        "false",
      );
      expect(
        screen.getByRole("tab", { name: "Pytania 2 do uzupełnienia" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(
        screen.getByRole("tab", { name: "Wyniki 1 do uzupełnienia" }),
      ).toHaveAttribute("aria-controls", "panel-results");
    });
  });

  describe("when a tab is chosen", () => {
    it("opens it", () => {
      const onChange = vi.fn();
      renderWithI18n(
        <EditorTabs tab="basics" counts={COUNTS} onChange={onChange} />,
      );

      fireEvent.click(screen.getByRole("tab", { name: /Wyniki/ }));

      expect(onChange).toHaveBeenCalledWith("results");
    });
  });

  describe("when the arrow keys move along the tabs", () => {
    it("opens the next one", () => {
      const onChange = vi.fn();
      renderWithI18n(
        <EditorTabs tab="results" counts={COUNTS} onChange={onChange} />,
      );

      fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });

      expect(onChange).toHaveBeenCalledWith("basics");
    });
  });
});
