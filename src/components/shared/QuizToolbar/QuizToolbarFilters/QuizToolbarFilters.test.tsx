import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_QUIZ_FILTERS } from "@/constants/quiz-filters";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizToolbarFilters } from "./QuizToolbarFilters";

const COUNTS = {
  resultKinds: { identity: 2, ideology: 11, party: 8, candidate: 1 },
  tags: {},
  lengths: { short: 6, medium: 5, long: 2 },
};

const stubPhone = () =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("max-width"),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));

const renderFilters = (onChange = vi.fn()) => {
  renderWithI18n(
    <QuizToolbarFilters
      filters={{ ...DEFAULT_QUIZ_FILTERS, resultKinds: ["identity"] }}
      counts={COUNTS}
      resultCount={2}
      onChange={onChange}
    />,
  );

  return onChange;
};

const openFilters = () =>
  fireEvent.click(screen.getByRole("button", { name: "Filtry, wybrane: 1" }));

describe("<QuizToolbarFilters />", () => {
  afterEach(() => vi.unstubAllGlobals());

  describe("given a chosen option", () => {
    it('counts it on "Filtry", closed', () => {
      renderFilters();

      expect(
        screen.getByRole("button", { name: "Filtry, wybrane: 1" }),
      ).toHaveAttribute("aria-expanded", "false");
      expect(screen.queryByRole("group", { name: "Filtry" })).toBeNull();
    });
  });

  describe("when it is opened on a wide screen", () => {
    it("shows the set in a panel under the button, without the order", () => {
      renderFilters();
      openFilters();

      const panel = screen.getByRole("group", { name: "Filtry" });

      expect(
        screen.getByRole("button", { name: "Filtry, wybrane: 1" }),
      ).toHaveAttribute("aria-controls", panel.id);
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(screen.queryByRole("group", { name: "Sortuj" })).toBeNull();
    });
  });

  describe("when an option is chosen in it", () => {
    it("passes the change on", () => {
      const onChange = renderFilters();

      openFilters();
      fireEvent.click(screen.getByRole("button", { name: /^Partie/ }));

      expect(onChange).toHaveBeenCalledWith({
        resultKinds: ["identity", "party"],
      });
    });
  });

  describe("when its main button is pressed", () => {
    it("closes and gives the focus back to Filtry", () => {
      renderFilters();
      openFilters();
      fireEvent.click(screen.getByRole("button", { name: "Pokaż 2 quizy" }));

      expect(screen.queryByRole("group", { name: "Filtry" })).toBeNull();
      expect(
        screen.getByRole("button", { name: "Filtry, wybrane: 1" }),
      ).toHaveFocus();
    });
  });

  describe("when it is opened on a phone", () => {
    it("shows the set with the order in a sheet that Escape closes", () => {
      stubPhone();
      renderFilters();
      openFilters();

      const sheet = screen.getByRole("dialog", { name: "Filtry" });

      expect(screen.getByRole("group", { name: "Sortuj" })).toBeInTheDocument();

      fireEvent.keyDown(sheet, { key: "Escape" });

      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
