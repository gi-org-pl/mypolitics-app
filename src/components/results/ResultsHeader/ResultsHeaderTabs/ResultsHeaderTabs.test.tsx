import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import {
  OTHER_SOURCE,
  SCENE_SOURCE,
} from "@/utils/module-scene/sceneSource.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { ResultsTab } from "../ResultsHeader.types";
import { ResultsHeaderTabs } from "./ResultsHeaderTabs";

const renderTabs = (
  activeTab: ResultsTab = "results",
  source: ResultSource | null = null,
) => {
  const onTabChange = vi.fn();
  renderWithI18n(
    <ResultSourceContext value={source}>
      <ResultsHeaderTabs activeTab={activeTab} onTabChange={onTabChange} />
    </ResultSourceContext>,
  );

  return { onTabChange };
};

describe("<ResultsHeaderTabs />", () => {
  describe("when rendered", () => {
    it("renders a tab list with both tabs, results first", () => {
      renderTabs();

      const tabs = screen.getAllByRole("tab");

      expect(screen.getByRole("tablist")).toBeInTheDocument();
      expect(tabs).toHaveLength(2);
      expect(tabs[0]).toHaveTextContent("Twoje wyniki");
      expect(tabs[1]).toHaveTextContent("Tryb porównania");
    });
  });

  describe("given a result handed in from this browser", () => {
    it("calls the results the viewer's own", () => {
      renderTabs("results", SCENE_SOURCE);

      expect(screen.getAllByRole("tab")[0]).toHaveTextContent("Twoje wyniki");
    });
  });

  describe("given a result of somebody else", () => {
    it("names the tab without calling the result the viewer's own", () => {
      renderTabs("results", OTHER_SOURCE);

      expect(screen.getAllByRole("tab")[0]).toHaveTextContent("Ten wynik");
      expect(screen.queryByText("Twoje wyniki")).not.toBeInTheDocument();
    });
  });

  describe("given the active tab", () => {
    it("marks it as selected", () => {
      renderTabs("comparison");

      expect(screen.getByRole("tab", { name: "Twoje wyniki" })).toHaveAttribute(
        "aria-selected",
        "false",
      );
      expect(
        screen.getByRole("tab", { name: "Tryb porównania" }),
      ).toHaveAttribute("aria-selected", "true");
    });

    it("tints the other tab under the pointer", () => {
      renderTabs("comparison");

      expect(screen.getByRole("tablist")).toHaveClass(
        "[&>[role=tab][aria-selected=false]]:hover:bg-gi-ash/50!",
      );
    });
  });

  describe("when the other tab is pressed", () => {
    it("calls onTabChange with that tab", () => {
      const { onTabChange } = renderTabs();

      fireEvent.click(screen.getByRole("tab", { name: "Tryb porównania" }));

      expect(onTabChange).toHaveBeenCalledTimes(1);
      expect(onTabChange).toHaveBeenCalledWith("comparison");
    });

    it("does not switch until activeTab changes", () => {
      renderTabs();

      fireEvent.click(screen.getByRole("tab", { name: "Tryb porównania" }));

      expect(screen.getByRole("tab", { name: "Twoje wyniki" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  });

  describe("when an arrow key is pressed on the active tab", () => {
    it("moves focus to the other tab and calls onTabChange", () => {
      const { onTabChange } = renderTabs("comparison");

      const resultsTab = screen.getByRole("tab", { name: "Twoje wyniki" });
      const comparisonTab = screen.getByRole("tab", {
        name: "Tryb porównania",
      });

      expect(comparisonTab).toHaveAttribute("tabindex", "0");
      expect(resultsTab).toHaveAttribute("tabindex", "-1");

      comparisonTab.focus();
      fireEvent.keyDown(comparisonTab, { key: "ArrowLeft" });

      expect(onTabChange).toHaveBeenCalledWith("results");
      expect(resultsTab).toHaveFocus();
    });
  });
});
