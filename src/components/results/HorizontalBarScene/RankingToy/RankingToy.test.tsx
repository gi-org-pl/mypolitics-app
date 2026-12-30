import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RankingToy } from "./RankingToy";

const ROWS = [
  { orientation: createOrientation("lew", "Lew"), value: 70 },
  { orientation: createOrientation("orzel", "Orzeł"), value: 40 },
];

describe("<RankingToy />", () => {
  describe("given a ranking", () => {
    it("draws its rows in their order, and marks the picked one", () => {
      renderWithI18n(
        <RankingToy
          rows={ROWS}
          pickedId="orzel"
          isCut={false}
          isApart={false}
          listRef={null}
        />,
      );

      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual([
        expect.stringContaining("Lew"),
        expect.stringContaining("Orzeł"),
      ]);
      expect(
        screen
          .getAllByRole("listitem")
          .map((row) => row.dataset.picked === "true"),
      ).toEqual([false, true]);
    });
  });

  describe("given a ranking of a category", () => {
    it("says which one it is", () => {
      renderWithI18n(
        <RankingToy
          rows={ROWS}
          category="Transport"
          pickedId="lew"
          isCut={false}
          isApart={false}
          listRef={null}
        />,
      );

      expect(screen.getByText("Transport")).toBeInTheDocument();
    });
  });
});
