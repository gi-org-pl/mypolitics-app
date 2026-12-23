import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationGroup } from "./OrientationGroup";

const entries = ["A", "B", "C", "D", "E", "F"].map((letter) => ({
  orientation: createOrientation(letter, `Orientacja ${letter}`),
}));

const getNames = () =>
  screen.getAllByTestId("orientation-name").map((name) => name.textContent);

describe("<OrientationGroup />", () => {
  describe("given more orientations than a group shows", () => {
    it("names the group by its type, shows the first four, and all of them on demand", () => {
      renderWithI18n(
        <OrientationGroup
          type="ideology"
          entries={entries}
          isSearching={false}
          onPick={vi.fn()}
        />,
      );

      expect(screen.getByRole("region", { name: "Ideologie" })).toBeVisible();
      expect(getNames()).toHaveLength(4);

      fireEvent.click(
        screen.getByRole("button", { name: "Pokaż wszystkie (6)" }),
      );

      expect(getNames()).toHaveLength(6);
      expect(
        screen.queryByRole("button", { name: /Pokaż wszystkie/ }),
      ).not.toBeInTheDocument();
      expect(
        screen.getAllByTestId("orientation-name")[4].closest("button"),
      ).toHaveFocus();
    });
  });

  describe("given the quiz's own name of the group", () => {
    it("names the group by it, not by its type", () => {
      renderWithI18n(
        <OrientationGroup
          type="party"
          label="Kandydaci"
          entries={entries}
          isSearching={false}
          onPick={vi.fn()}
        />,
      );

      expect(screen.getByRole("region", { name: "Kandydaci" })).toBeVisible();
      expect(
        screen.getByRole("heading", { level: 3, name: "Kandydaci" }),
      ).toBeVisible();
      expect(screen.queryByText("Partie")).not.toBeInTheDocument();
    });
  });

  describe("while searching", () => {
    it("shows every match", () => {
      renderWithI18n(
        <OrientationGroup
          type="party"
          entries={entries}
          isSearching
          onPick={vi.fn()}
        />,
      );

      expect(getNames()).toHaveLength(6);
      expect(screen.getByRole("region", { name: "Partie" })).toBeVisible();
    });
  });
});
