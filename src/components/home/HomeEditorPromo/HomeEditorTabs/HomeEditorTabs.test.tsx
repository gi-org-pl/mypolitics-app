import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HomeEditorTabs } from "./HomeEditorTabs";

const renderTabs = () => {
  const onChoose = vi.fn();
  const onFocus = vi.fn();

  renderWithI18n(
    <HomeEditorTabs chosenId="class" onChoose={onChoose} onFocus={onFocus} />,
  );

  return { onChoose, onFocus };
};

const getTab = (name: string) => screen.getByRole("tab", { name });

describe("<HomeEditorTabs />", () => {
  beforeEach(() => stubReducedMotion(false));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("offers the groups under a visible line which says that they are examples", () => {
    renderTabs();

    expect(
      screen.getByRole("tablist", { name: "Przykładowe quizy" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Przykładowe quizy")).toBeVisible();
    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
      "Gmina",
      "Klasa",
      "Zespół",
      "Znajomi",
    ]);
  });

  it("shows which one is on", () => {
    renderTabs();

    expect(getTab("Klasa")).toHaveAttribute("aria-selected", "true");
    expect(getTab("Gmina")).toHaveAttribute("aria-selected", "false");
  });

  it("has the button that stops the movement", () => {
    renderTabs();

    expect(
      screen.getByRole("button", { name: "Zatrzymaj ruch" }),
    ).toBeInTheDocument();
  });

  describe("when a tab is pressed", () => {
    it("reports the example", () => {
      const { onChoose } = renderTabs();

      fireEvent.click(getTab("Zespół"));

      expect(onChoose).toHaveBeenCalledExactlyOnceWith("team");
    });
  });

  describe("when an arrow key is pressed on a tab", () => {
    it("reports the next example", () => {
      const { onChoose } = renderTabs();

      fireEvent.keyDown(getTab("Klasa"), { key: "ArrowRight" });

      expect(onChoose).toHaveBeenCalledWith("team");
    });
  });

  describe("when the focus comes to a tab", () => {
    it("reports it", () => {
      const { onFocus } = renderTabs();

      fireEvent.focus(getTab("Klasa"));

      expect(onFocus).toHaveBeenCalled();
    });
  });
});
