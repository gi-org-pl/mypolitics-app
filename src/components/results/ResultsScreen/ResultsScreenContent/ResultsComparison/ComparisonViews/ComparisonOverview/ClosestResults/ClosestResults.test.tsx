import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ClosestResults } from "./ClosestResults";
import { group, pair, withUnnamed } from "./ClosestResults.fixtures";

const getRowNames = () =>
  screen.getAllByTestId("closest-row-name").map((name) => name.textContent);

describe("<ClosestResults />", () => {
  describe("given two people closest to different results", () => {
    it("is a module named after what it shows", () => {
      renderWithI18n(<ClosestResults people={pair} />);

      expect(
        screen.getByRole("region", { name: "Najbliższy wynik" }),
      ).toBeVisible();
    });

    it("draws a row per result, in the order of their people", () => {
      renderWithI18n(<ClosestResults people={pair} />);

      expect(getRowNames()).toEqual(["Progresywizm", "Tradycjonalizm"]);
    });
  });

  describe("given a group", () => {
    it("puts the people of one result together, the largest group first", () => {
      renderWithI18n(<ClosestResults people={group} />);

      expect(getRowNames()).toEqual([
        "Progresywizm",
        "Tradycjonalizm",
        "Interwencjonizm",
      ]);
      expect(
        within(screen.getByRole("list", { name: "Progresywizm" }))
          .getAllByRole("img")
          .map((avatar) => avatar.getAttribute("aria-label")),
      ).toEqual(["Ty", "Znajomy B", "Znajomy D"]);
    });
  });

  describe("given someone whose header names no result", () => {
    it("draws them last, in a row of their own", () => {
      renderWithI18n(<ClosestResults people={withUnnamed} />);

      expect(getRowNames()).toEqual(["Progresywizm", "Brak dopasowania"]);
    });
  });
});
