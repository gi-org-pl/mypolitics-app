import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { RaceToy } from "./RaceToy";

const RANKING = [
  { orientation: createOrientation("lew", "Lew"), value: 70 },
  { orientation: createOrientation("orzel", "Orzeł"), value: 40 },
];

describe("<RaceToy />", () => {
  describe("given a ranking", () => {
    it("draws its rows in their order", () => {
      renderWithI18n(<RaceToy ranking={RANKING} listRef={null} />);

      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual([
        expect.stringContaining("Lew"),
        expect.stringContaining("Orzeł"),
      ]);
    });
  });

  describe("given a ranking of a category", () => {
    it("says which one it is", () => {
      renderWithI18n(
        <RaceToy ranking={RANKING} category="Transport" listRef={null} />,
      );

      expect(screen.getByText("Transport")).toBeInTheDocument();
    });
  });
});
